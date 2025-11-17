const hamMenuButton = document.querySelector(".ham-menu-button");
const hamMenu = document.querySelector(".hamMenu");


hamMenuButton.addEventListener("click", () => {
    hamMenu.classList.toggle("Active");
    hamMenuButton.classList.toggle("active");
});
