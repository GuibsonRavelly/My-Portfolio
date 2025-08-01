// Componente Header: Navegação principal do portfólio
const Header = ({ setCurrentPage }) => (
  <header className="bg-gray-900 text-white p-4 flex flex-col sm:flex-row justify-between items-center rounded-b-lg shadow-lg">

    <h1 className="text-2xl font-extrabold cursor-pointer  mb-2 sm:mb-0"onClick={() => setCurrentPage('home')}>Guibson Ravelly</h1>
    <nav className="flex flex-wrap justify-center sm:space-x-6 space-x-3">
      {/* Botões de navegação que atualizam o estado da página atual */}
      <button
        onClick={() => setCurrentPage('home')}
        className="px-4 py-2 hover:bg-gray-700 rounded-md transition duration-300 ease-in-out text-lg font-medium"
      >
        Início
      </button>
      <button
        onClick={() => setCurrentPage('about')} // Novo botão para a seção "Sobre Mim"
        className="px-4 py-2 hover:bg-gray-700 rounded-md transition duration-300 ease-in-out text-lg font-medium"
      >
        Sobre Mim
      </button>
      <button
        onClick={() => setCurrentPage('projects')}
        className="px-4 py-2 hover:bg-gray-700 rounded-md transition duration-300 ease-in-out text-lg font-medium"
      >
        Projetos
      </button>
      <button
        onClick={() => setCurrentPage('contact')}
        className="px-4 py-2 hover:bg-gray-700 rounded-md transition duration-300 ease-in-out text-lg font-medium"
      >
        Contato
      </button>
    </nav>
  </header>
);

export default Header