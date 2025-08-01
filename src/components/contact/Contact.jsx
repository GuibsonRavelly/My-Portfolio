const Contact = () => (
  <section className="p-8 text-center bg-white rounded-lg shadow-md mx-auto max-w-4xl mt-8 animate-fade-in">
    <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 pb-2 border-blue-500">Entre em Contato</h2>
    <p className="mb-4 text-lg text-gray-700 flex items-center justify-center">
      <span className="text-2xl mr-3">📧</span>
      <a href="mailto:guibson@email.com" className="text-blue-600 hover:underline font-medium">guibsonravelly@gmail.com</a>
    </p>
    <p className="text-lg text-gray-700 flex items-center justify-center">
      <span className="text-2xl mr-3">🔗</span>
      <a href="https://github.com/guibsonravelly" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">github.com/guibson</a>
    </p>
  </section>
);

export default Contact;