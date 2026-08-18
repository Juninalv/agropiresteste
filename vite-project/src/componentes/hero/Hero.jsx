import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__container">
        <div className="hero__content">
          <span className="hero__subtitle"></span>

          <h1 className="hero__title">
            Realizando sonhos e fazendo boas amizades!
          </h1>

          <p className="hero__text">Tratores, peças e implementos agrícolas!</p>

          <a href="#contato" className="hero__button">
            Agende sua visita!
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
