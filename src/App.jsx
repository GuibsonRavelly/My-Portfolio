import React, { useState } from 'react';
import Header from './components/header/Header';
import Home from './components/Home/Home';
import About from './components/about/About';
import Projects from './components/projects/projects';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import './index.css';

function App() {
  // Estado para controlar a página atual exibida
  const [currentPage, setCurrentPage] = useState('home');

  return (
    // Estrutura principal da aplicação com classes Tailwind para layout flexível
    // Fundo principal alterado para um cinza escuro
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Cabeçalho com navegação */}
      <Header setCurrentPage={setCurrentPage} />

      {/* Conteúdo principal que muda de acordo com a página atual */}
      <main className="flex-grow p-4">
        {(() => {
          switch (currentPage) {
            case 'home':
              return <Home setCurrentPage={setCurrentPage} />;
            case 'about':
              return <About />;
            case 'projects':
              return <Projects />;
            case 'contact':
              return <Contact />;
            default:
              return <Home setCurrentPage={setCurrentPage} />; // Página padrão
          }
        })()}
      </main>

      {/* Rodapé */}
      <Footer />
    </div>
  );
}

export default App;
