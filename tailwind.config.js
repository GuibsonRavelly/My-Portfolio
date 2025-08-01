    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Isso inclui todos os seus arquivos JS, TS, JSX, TSX na pasta src
      ],
      theme: {
        extend: {
          fontFamily: { // Adiciona a fonte Inter
            inter: ['Inter', 'sans-serif'],
          },
        },
      },
      plugins: [],
    }
    