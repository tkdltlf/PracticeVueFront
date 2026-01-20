const plugin = require("tailwindcss/plugin");

module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui"),
    plugin(function ({ addVariant }) {
      addVariant("is-drawer-open", [
        ".drawer-toggle:checked ~ &",
        ".drawer-toggle:checked ~ .drawer-side &",
      ]);
      addVariant("is-drawer-close", [
        ".drawer-toggle:not(:checked) ~ &",
        ".drawer-toggle:not(:checked) ~ .drawer-side &",
      ]);
    }),
  ],
};
