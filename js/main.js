const hamMenuButton = document.querySelector(".hamMenuButton");
const hamMenu = document.querySelector(".hamMenu");


hamMenuButton.addEventListener("click", () => {
    hamMenu.classList.toggle("Active");
});