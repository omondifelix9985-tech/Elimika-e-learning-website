const openButton = document.querySelector(".open-icon-box");
const sideBar = document.querySelector(".nav-links");

openButton.onclick = function () {
    sideBar.classList.toggle(`open`);
};

// popup code
const openpopUp = document.querySelector(".hero-button");
const popupCard = document.querySelector(".user-popup-card");
const closepopUp = document.querySelector(".popup-close-btn");

openpopUp.onclick = function () {
    popupCard.classList.add(`popup`);
};

closepopUp.onclick = function () {
    popupCard.classList.remove(`popup`);
    console.log("log")
};