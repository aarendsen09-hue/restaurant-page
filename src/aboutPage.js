import lukeImage from "./luke.png";

const image = document.createElement("img");
image.src = lukeImage;

export function aboutPage() {
    const contentDiv = document.querySelector("#content");
    contentDiv.replaceChildren();
    const about = document.createElement("div");
    about.classList.add("about-list");
    const aboutTitle = document.createElement("h1");
    aboutTitle.textContent = "About Us";
    about.appendChild(aboutTitle);

    const hours = document.createElement("h2");
    hours.textContent = "Our Hours";
    about.appendChild(hours);
    const hourList = document.createElement("ul");
    const wk = document.createElement("li");
    wk.textContent = "Monday-Thursday: 6am - 2pm";
    hourList.appendChild(wk);
    const fri = document.createElement("li");
    fri.textContent = "Friday: 6am - 3pm";
    hourList.appendChild(fri);
    const sat = document.createElement("li");
    sat.textContent = "Saturday: 7am - 4pm";
    hourList.appendChild(sat);
    const sun = document.createElement("li");
    sun.textContent = "Sunday: 7am - 2pm";
    hourList.appendChild(sun);
    about.appendChild(hourList);
    contentDiv.appendChild(about);

    const meet = document.createElement("h2");
    meet.textContent = "Meet Luke";
    about.appendChild(meet);
    const aboutLuke = document.createElement("h3");
    aboutLuke.textContent = "Luke Danes is a hardworking man and long-time resident of Stars Hollow. He loves to cook and his favorite customer is Lorelai Gilmore.";
    about.appendChild(aboutLuke);
    about.appendChild(image);
}