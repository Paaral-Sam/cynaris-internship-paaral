const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;

  document.documentElement.dataset.theme =
    currentTheme === "dark" ? "light" : "dark";
});
