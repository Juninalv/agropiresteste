import "./nossaHistoria.css";

import proprietarios from "../../assets/historia.jpg";

function NossaHistoria() {
  return (
    <section className="historia" id="sobre">
      <div className="container historia__container">
        <div className="historia__imagem">
          <img src={proprietarios} alt="Proprietários da Agro Pires" />
        </div>

        <div className="historia__content">
          <span className="historia__subtitle">Nossa história</span>

          <h2 className="historia__title">
            Experiência, parceria e paixão pelo campo.
          </h2>

          <p className="historia__text">
            A Agro Pires nasceu da paixão pelo agronegócio e do desejo de
            oferecer aos produtores soluções de qualidade para o trabalho no
            campo.
          </p>

          <p className="historia__text">
            Ao longo de nossa trajetória, construímos nossa história através da
            confiança, do compromisso e, principalmente, das boas amizades que
            fazemos pelo caminho.
          </p>
        </div>
      </div>
    </section>
  );
}

export default NossaHistoria;
