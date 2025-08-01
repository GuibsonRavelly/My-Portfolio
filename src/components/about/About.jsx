const About = () => (
  <section className="p-8 bg-white rounded-lg text-justify shadow-md mx-auto max-w-4xl mt-8 animate-fade-in">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 pb-2 border-blue-500">Sobre Mim</h2>
    <div className="text-lg text-gray-700 leading-relaxed space-y-4">
      <p>
        Olá! Sou Guibson Ravelly, um profissional com paixão por transformar ideias em soluções digitais.
        Minha jornada na tecnologia começou com o desenvolvimento front-end, onde me especializei em criar
        experiências de usuário intuitivas e responsivas utilizando  <span className="font-semibold text-blue-600">React !</span>.
      </p>
      <p>
        Ao longo da minha carreira, expandi minhas habilidades para a área de <span className="font-semibold text-black-600">Análise de Dados</span>,
        adquirindo proficiência em <span className="font-semibold text-green-600">SQL</span> para manipulação e extração de dados, e em <span className="font-semibold text-purple-600">Power BI</span>
        para a criação de dashboards e relatórios visuais que impulsionam a tomada de decisões estratégicas.
      </p>
      <p>
        Acredito que a combinação dessas duas áreas me permite não apenas construir interfaces bonitas e funcionais,
        mas também entender a fundo os dados que as alimentam, criando soluções mais completas e eficientes.
        Estou sempre em busca de novos desafios e oportunidades para aprender e crescer.
      </p>
    </div>

     <div className="mt-8 pt-6 border-t border-gray-300"> {/* Borda ajustada para fundo claro */}
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Minhas Ferramentas e Tecnologias</h3> {/* Título escuro */}
      <div className="flex flex-wrap justify-center gap-8">

        {/* Ícone React */}
        <div className="flex cursor-pointer   flex-col items-center text-gray-700">
          <img 
            className="w-16 h-16 hover:scale-110 transition-transform duration-300" // Mantém as classes de tamanho
            src="/image/react.svg" // Caminho para sua imagem SVG (assumindo que está em public/image/)
            alt="React Logo" // Adicionado texto alternativo para acessibilidade
            onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/64x64/cccccc/333333?text=React'; }} // Fallback
          />
          <span className="mt-2 text-sm font-medium text-gray-700">React</span>
        </div>

        {/* Ícone SQL (Representação de Banco de Dados) */}
        <div className="flex flex-col items-center  hover:scale-110 transition-transform duration-300 text-gray-700 cursor-pointer">
          <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> {/* Cor revertida para green-600 */}
            <path d="M20 18H4V8h16v10zm0-12H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-.9-2zM4 10h16v2H4v-2zm0 4h16v2H4v-2z"/>
          </svg>
          <span className="mt-2 text-sm font-medium text-gray-700">SQL</span>
        </div>

        {/* Ícone Power BI (Representação de Gráfico de Barras) */}
        <div className="flex flex-col items-center text-gray-700 cursor-pointer  hover:scale-110 transition-transform duration-300" >
          <svg className="w-16 h-16 text-purple-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> {/* Cor revertida para purple-600 */}
            <path d="M5 9.2h3V19H5zM10.6 5h3v14h-3zm5.6 8H19v6h-3.8zM4 21h16c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2z"/>
          </svg>
          <span className="mt-2 text-sm font-medium text-gray-700">Power BI</span>
        </div>

        {/* Ícone Análise de Dados (Representação de Lupa com Gráfico) */}
        <div className="flex flex-col items-center text-gray-700 cursor-pointer  hover:scale-110 transition-transform duration-300">
          <svg className="w-16 h-16 text-yellow-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"> {/* Cor revertida para yellow-600 */}
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM12 7H7v2h5V7zm0 3H7v2h5v-2z"/>
          </svg>
          <span className="mt-2 text-sm font-medium text-gray-700">Análise de Dados</span>
        </div>

      </div>
    </div>
  </section>
);

export default About