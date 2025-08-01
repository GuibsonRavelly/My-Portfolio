import React from 'react';

const Home = ({ setCurrentPage }) => (
  <section className="p-8 bg-white-10 rounded-lg shadow-xl mx-auto max-w-5xl mt-8 animate-fade-in">
    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
      {/* Seção de Texto */}
      <div className="text-justify md:text-left md:w-1/2">
        {/* Título com atraso */}
        <h2 className="text-5xl font-extrabold text-white leading-tight mb-4 animate-fade-in animation-delay-1500">
          HI, I`m <span className="text-blue-600">Guibson Ravelly</span>
        </h2>
        {/* Parágrafo principal com atraso */}
        <p className="text-xl text-white leading-relaxed mb-6 animate-fade-in animation-delay-800">
          Desenvolvedor Front-end, construo interfaces de usuário intuitivas e responsivas,
          especializado em criar experiências dinâmicas com <span className="font-semibold text-blue-600">React !</span><br/>
          Atuo também como Analista de Dados, transformando informações em insights com <span className="font-semibold text-green-600">SQL</span> e <span className="font-semibold text-purple-600">Power BI</span>.
        </p>
        {/* Parágrafo da missão com atraso */}
        <p className="text-lg text-white mb-8 animate-fade-in animation-delay-1500">
          Minha missão é criar soluções digitais inovadoras e eficientes que realmente façam a diferença.
        </p>
        {/* Botão de Chamada para Ação com atraso */}
        <button
          onClick={() => setCurrentPage('about')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105 animate-fade-in animation-delay-3000"
        >
          Saiba Mais Sobre Mim
        </button>
      </div>

      {/* Seção de Imagem/Ilustração */}
      {/* Imagem com atraso */}
      <div className="md:w-1/2 flex justify-start items-center p-4">
        <img
          className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-lg filter brightness-75 animate-fade-in animation-delay-5000"
          src="/image/foto.jpeg"
          alt="Guibson Ravelly Profile"
          onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/320x320/cccccc/333333?text=Imagem+Nao+Encontrada'; }}
        />
      </div>
    </div>
  </section>
);

export default Home;
