const Projects = () => (
  <section className="p-8 bg-white  rounded-lg shadow-md  mx-auto max-w-4xl mt-8 animate-fade-in">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 pb-2 border-blue-500">Meus Projetos</h2>
    <ul className="space-y-6">
      <li className="bg-gray-50 p-5 rounded-lg  shadow-sm hover:shadow-md transition duration-300 ease-in-out flex items-center">
        <span className="text-3xl mr-4">💈</span>
        <div className="cursor-pointer">
          <h3 className="text-xl  font-semibold text-gray-800">Site da Barbearia</h3>
          <p className="text-gray-600">Desenvolvido com React e CSS puro, oferecendo uma experiência moderna e responsiva para clientes.</p>
        </div>
      </li>
      <li className="bg-gray-50 p-5  rounded-lg shadow-sm hover:shadow-md transition duration-300 ease-in-out flex items-center">
        <span className="text-3xl mr-4">📊</span>
        <div className="cursor-pointer">
          <h3 className="text-xl font-semibold  text-gray-800">Dashboard Power BI</h3>
          <p className="text-gray-600">Análise detalhada de vendas, transformando dados brutos em insights acionáveis para decisões estratégicas.</p>
        </div>
      </li>
      <li className="bg-gray-50 p-5 rounded-lg  shadow-sm hover:shadow-md transition duration-300 ease-in-out flex items-center">
        <span className="text-3xl mr-4">🗂️</span>
        <div className="cursor-pointer"> 
          <h3 className="text-xl font-semibold  text-gray-800">Sistema de Agendamento</h3>
          <p className="text-gray-600">Aplicação React integrada com banco de dados SQL para gerenciamento eficiente de agendamentos.</p>
        </div>
      </li>
    </ul>
  </section>
);

export default Projects;