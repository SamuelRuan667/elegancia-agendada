
import { CalendarDays, Clock, Sparkles, ArrowRight } from 'lucide-react';
import '../styles/home.css';

function Home() {
  return (
    <div className="home">
      <header className="header">
        <a href="/" className="logo">
          <span>Elegância</span>
          <small>AGENDADA</small>
        </a>

        <nav className="navigation">
          <a href="#inicio">Início</a>
          <a href="#tratamentos">Tratamentos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>

        <a href="/login" className="header-button">
          Entrar
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="subtitle">
              <Sparkles size={16} />
              BELEZA E CUIDADO EM CADA DETALHE
            </span>

            <h1>
              Sua pele merece
              <span> cuidado especial.</span>
            </h1>

            <p>
              Descubra uma experiência de cuidado e bem-estar
              através de tratamentos estéticos faciais
              pensados para você.
            </p>

            <a href="/agendamento" className="primary-button">
              Agendar horário
              <ArrowRight size={18} />
            </a>

            <div className="hero-info">
              <div>
                <CalendarDays size={19} />
                <span>Agendamento fácil</span>
              </div>

              <div>
                <Clock size={19} />
                <span>Escolha seu horário</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000"
              alt="Tratamento estético facial"
            />
          </div>
        </section>

        <section className="treatments" id="tratamentos">
          <span className="section-subtitle">NOSSOS CUIDADOS</span>

          <h2>Um momento dedicado a você.</h2>

          <p>
            Conheça nossos tratamentos e encontre o cuidado
            ideal para sua pele.
          </p>

          <div className="treatment-placeholder">
            <Sparkles size={28} />
            <span>
              Os tratamentos disponíveis serão apresentados aqui.
            </span>
            <small>
              A administradora poderá cadastrar e gerenciar
              todos os tratamentos pelo painel administrativo.
            </small>
          </div>
        </section>

        <section className="about" id="sobre">
          <div>
            <span className="section-subtitle">SOBRE NÓS</span>
            <h2>Cuidar de você é nossa essência.</h2>
            <p>
              Acreditamos que cada pessoa merece um momento
              especial de autocuidado. Nosso objetivo é
              proporcionar uma experiência acolhedora,
              dedicada à beleza e ao bem-estar da sua pele.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer" id="contato">
        <a href="/" className="logo">
          <span>Elegância</span>
          <small>AGENDADA</small>
        </a>

        <p>Seu momento de cuidado começa aqui.</p>

        <span>© 2026 Elegância Agendada. Todos os direitos reservados.</span>
      </footer>
    </div>
  );
}

export default Home;