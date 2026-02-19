/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
        colors: {
          primary: {
            DEFAULT: "#8D55D0",
            light: "#A879E0",
            dark: "#6F3FA8",
            projectsFontColor: "#64748B",
            tableNameFontColor: "#1C1A26",
            primaryFontColor : "#0F172A",
            borderColor : "#8D55D0",
            selectedRadioButtonBorderColor : "#D1B4F3",
            selectedRadioButtonColor : "#8D55D0",
            grey:"#64748B",
            linkColor : "#4338CA",
            primary: '#3b82f6',
            'background-light': '#f8fafc',
          },
          secondary:{
            DEFAULT:"#64748B",
            borderColor: "#94A3B8",
          },
          fontFamily: {
            display: ['Inter', 'sans-serif'],
          },
        }
      }
    },
  plugins: [],
}
