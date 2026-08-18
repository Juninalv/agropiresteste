import "./Footer.css";

import logo from "../../assets/logo.png";

function Footer() {
  const whatsapp =
    "https://wa.me/5512997314471?text=Olá! Gostaria de entrar em contato com a Agro Pires.";

  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__brand">
          <a href="#inicio" className="footer__logo">
            <img src={logo} alt="Logo Agro Pires" />
            <span>Agro Pires</span>
          </a>

          <p>
            Tratores, peças e implementos agrícolas para quem faz o campo
            acontecer.
          </p>
        </div>

        <div className="footer__navigation">
          <h3>Navegação</h3>

          <a href="#inicio">Início</a>
          <a href="#sobre">Nossa história</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#contato">Contato</a>
        </div>

        <div className="footer__contact">
          <h3>Fale conosco</h3>

          <p>Entre em contato para consultar nossos produtos.</p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__button"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© 2026 Agro Pires. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
