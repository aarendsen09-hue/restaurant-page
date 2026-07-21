export function loadPage() {
    const contentDiv = document.querySelector("#content");
    contentDiv.replaceChildren();
    const introDiv = document.createElement("div");
    const h1Intro = document.createElement("h1");
    h1Intro.textContent = "Welcome to Luke's Diner";
    introDiv.appendChild(h1Intro);
    const h2Intro = document.createElement("h2");
    h2Intro.textContent = "A Stars Hollow Favorite";
    introDiv.appendChild(h2Intro);
    const pIntro = document.createElement("p");
    pIntro.textContent = "Open since 1986";
    introDiv.appendChild(pIntro);
    contentDiv.appendChild(introDiv);
};