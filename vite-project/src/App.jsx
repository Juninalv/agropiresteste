import Catalogo from "./componentes/catalogo/Catalogo";
import Footer from "./componentes/footer/Footer";
import Header from "./componentes/header/Header";
import Hero from "./componentes/hero/Hero";
import NossaHistoria from "./componentes/nossaHistoria/nossaHistoria";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <NossaHistoria />
        <Catalogo />
        <Footer />
      </main>
    </>
  );
}

export default App;
