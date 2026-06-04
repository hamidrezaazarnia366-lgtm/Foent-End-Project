let menuBtn = document.getElementById("menu__btn");
let menu = document.querySelector(".wrapper-content_hearder");
let hamburgerMenu = document.querySelector(".menu");

if (menuBtn && menu) {
  hamburgerMenu.addEventListener("click", function () {
    if (hamburgerMenu.textContent == ">") {
      menu.style.left = "1rem";
      hamburgerMenu.textContent = "<";
      hamburgerMenu.style.position = "fixed";
    } else {
      menu.style.left = "-16rem";
      hamburgerMenu.textContent = ">";
      hamburgerMenu.style.position = "inherit";
    }
  });
}
