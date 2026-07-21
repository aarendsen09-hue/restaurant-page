import "./styles.css";
import { loadPage } from "./loadPage.js";
import { menuPage } from "./menuPage.js";
import { aboutPage } from "./aboutPage.js";

const homeButton = document.querySelector("#home");
const menuButton = document.querySelector("#menu");
const aboutButton = document.querySelector("#about");

loadPage();
homeButton.addEventListener("click", loadPage);
menuButton.addEventListener("click", menuPage);
aboutButton.addEventListener("click", aboutPage);
