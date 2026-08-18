import { useState } from "react";
import "./Header.css";

import logo from "../../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="container header__container">
        <a href="#inicio" className="header__brand">
          <img src={logo} alt="Logo Agro Pires" className="header__logo" />

          <span>Agro Pires</span>
        </a>

        <button
          className={`header__menu-button ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-navigation"
          className={`header__nav ${menuOpen ? "active" : ""}`}
        >
          <a href="#inicio" onClick={closeMenu}>
            Início
          </a>

          <a href="#sobre" onClick={closeMenu}>
            Sobre
          </a>

          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>

          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>
        </nav>

        <a href="#contato" className="header__contact">
          Fale conosco
        </a>
      </div>
    </header>
  );
}

export default Header;
