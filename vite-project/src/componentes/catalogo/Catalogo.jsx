import { useState } from "react";
import "./Catalogo.css";

import trator1 from "../../assets/trator1.jpg";
import trator2 from "../../assets/trator2.jpg";
import trator3 from "../../assets/trator3.jpg";

function Catalogo() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const whatsapp = (modelo) => {
    const mensagem = `Olá! Gostaria de saber mais informações sobre o ${modelo}, incluindo disponibilidade e condições.`;

    return `https://wa.me/5512997314471?text=${encodeURIComponent(mensagem)}`;
  };

  const slides = [
    {
      imagem: trator1,
      nome: "Trator XXXXX",
      alt: "Trator XXXXX",
      descricao:
        "Trator desenvolvido para oferecer desempenho, eficiência e versatilidade nas mais diversas atividades do campo.",
    },
    {
      imagem: trator2,
      nome: "Trator YYYYY",
      alt: "Trator YYYYY",
      descricao:
        "Uma opção robusta e eficiente para quem busca produtividade e confiabilidade no trabalho agrícola.",
    },
    {
      imagem: trator3,
      nome: "Trator ZZZZZ",
      alt: "Trator ZZZZZ",
      descricao:
        "Máquina desenvolvida para entregar força, praticidade e excelente desempenho nas atividades agrícolas.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="catalogo" id="catalogo">
      <div className="container">
        <div className="catalogo__header">
          <span className="catalogo__subtitle">Nosso catálogo</span>

          <h2 className="catalogo__title">
            Encontre o trator ideal para o seu trabalho
          </h2>

          <p className="catalogo__description">
            Confira alguns dos nossos modelos disponíveis e entre em contato
            para consultar informações, disponibilidade e condições.
          </p>
        </div>

        <div className="catalogo__carousel">
          <button
            className="catalogo__arrow catalogo__arrow--left"
            onClick={prevSlide}
            aria-label="Trator anterior"
          >
            ‹
          </button>

          <div className="catalogo__viewport">
            <div
              className="catalogo__grid"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((trator) => (
                <article className="catalogo__card" key={trator.nome}>
                  <div className="catalogo__image">
                    <img src={trator.imagem} alt={trator.alt} />
                  </div>

                  <div className="catalogo__content">
                    <h3>{trator.nome}</h3>

                    <p>{trator.descricao}</p>

                    <a
                      href={whatsapp(trator.nome)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="catalogo__button"
                    >
                      Tenho interesse
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            className="catalogo__arrow catalogo__arrow--right"
            onClick={nextSlide}
            aria-label="Próximo trator"
          >
            ›
          </button>
        </div>

        <div className="catalogo__dots">
          {slides.map((trator, index) => (
            <button
              key={trator.nome}
              className={`catalogo__dot ${
                currentSlide === index ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para ${trator.nome}`}
            />
          ))}
        </div>

        <div className="catalogo__action">
          <div className="catalogo__action-content">
            <h3>Quer conhecer todos os nossos modelos?</h3>

            <p>
              Confira nosso catálogo completo e encontre a máquina ideal para as
              necessidades do seu trabalho.
            </p>
          </div>

          <a href="#contato" className="catalogo__catalog-button">
            Ver catálogo completo
          </a>
        </div>
      </div>
    </section>
  );
}

export default Catalogo;
