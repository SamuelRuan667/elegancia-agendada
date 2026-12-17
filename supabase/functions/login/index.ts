import { createClient } from "npm:@supabase/supabase-js@2";
import bcrypt from "npm:bcryptjs@2";
import { SignJWT } from "npm:jose@5";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const jsonResponse = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  try {
    if (req.method !== "POST") {
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    const { email, senha } = await req.json();

    if (
      typeof email !== "string" ||
      typeof senha !== "string" ||
      !email.trim() ||
      !senha
    ) {
      return jsonResponse({ error: "Informe e-mail e senha." }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const jwtSecret = Deno.env.get("JWT_SECRET");

    if (!supabaseUrl || !serviceRoleKey || !jwtSecret) {
      throw new Error("Configuração do servidor incompleta.");
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data: usuario, error } = await supabase
      .from("usuarios")
      .select("id, nome, email, perfil, senha")
      .eq("email", email.trim().toLowerCase())
      .maybeSingle();

    if (error) {
      throw new Error("Erro ao consultar usuário.");
    }

    if (!usuario || !usuario.senha) {
      return jsonResponse({ error: "E-mail ou senha incorretos." }, 401);
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
      return jsonResponse({ error: "E-mail ou senha incorretos." }, 401);
    }

    if (!["admin", "cliente"].includes(usuario.perfil)) {
      return jsonResponse({ error: "Perfil de usuário inválido." }, 403);
    }

    const secret = new TextEncoder().encode(jwtSecret);

    const token = await new SignJWT({
      email: usuario.email,
      perfil: usuario.perfil,
      aud: "elegancia-agendada",
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(usuario.id)
      .setIssuedAt()
      .setExpirationTime("8h")
      .sign(secret);

    return jsonResponse({
      message: "Login realizado com sucesso.",
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        perfil: usuario.perfil,
      },
    });
  } catch (error) {
    console.error("Erro no login:", error);

    return jsonResponse(
      { error: "Não foi possível realizar o login." },
      500,
    );
  }
});
