
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clock, Users, Sparkles, LogOut } from 'lucide-react';
import { logout } from '../services/auth';
import '../styles/admin.css';

export default function Admin() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <h2>Elegância <span>Agendada</span></h2>

        <nav>
          <a href="#inicio" className="active">Visão geral</a>
          <a href="#agendamentos">Agendamentos</a>
          <a href="#tratamentos">Tratamentos</a>
          <a href="#horarios">Horários</a>
          <a href="#clientes">Clientes</a>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Sair da conta
        </button>
      </aside>

      <section className="admin-content" id="inicio">
        <header className="admin-header">
          <div>
            <p>Painel administrativo</p>
            <h1>Bem-vinda, Administradora!</h1>
          </div>
          <Sparkles size={28} />
        </header>

        <section className="admin-welcome">
          <h2>Gerencie seu espaço de beleza</h2>
          <p>
            Acompanhe os agendamentos, organize seus tratamentos
            e configure os horários de atendimento.
          </p>
        </section>

        <section className="admin-cards">
          <article>
            <CalendarDays />
            <h3>Agendamentos</h3>
            <p>Gerencie as solicitações dos clientes.</p>
          </article>

          <article>
            <Sparkles />
            <h3>Tratamentos</h3>
            <p>Cadastre e atualize seus procedimentos.</p>
          </article>

          <article>
            <Clock />
            <h3>Horários</h3>
            <p>Configure sua disponibilidade.</p>
          </article>

          <article>
            <Users />
            <h3>Clientes</h3>
            <p>Consulte os clientes cadastrados.</p>
          </article>
        </section>
      </section>
    </main>
  );
}