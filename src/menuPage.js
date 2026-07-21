export function menuPage() {
    const contentDiv = document.querySelector("#content");
    contentDiv.replaceChildren();
    const menu = document.createElement("div");
    const menuTitle = document.createElement("h1");
    menuTitle.textContent = "Our Locally Sourced Menu";
    menu.appendChild(menuTitle);
    const apps = document.createElement("h2");
    apps.textContent = "Appetizers";
    menu.appendChild(apps);
    const appList = document.createElement("div");

    const porkBelly = document.createElement("div");
    porkBelly.classList.add("menu-item");
    const porkBellyDiv = document.createElement("div");
    porkBellyDiv.classList.add("top");
    const porkBellyTitle = document.createElement("h3");
    porkBellyTitle.textContent = "Bacon and Egg";
    const porkBellyPrc = document.createElement("p");
    porkBellyPrc.classList.add("price");
    porkBellyPrc.textContent = "$11";
    porkBellyDiv.appendChild(porkBellyTitle);
    porkBellyDiv.appendChild(porkBellyPrc);
    porkBelly.appendChild(porkBellyDiv);
    const porkBellyDspt = document.createElement("p");
    porkBellyDspt.textContent = "Maple-lacquered pork belly served on top of one perfect egg";
    porkBelly.appendChild(porkBellyDspt);
    appList.appendChild(porkBelly);

    const yogurt = document.createElement("div");
    yogurt.classList.add("menu-item");
    const yogurtDiv = document.createElement("div");
    yogurtDiv.classList.add("top");
    const yogurtTitle = document.createElement("h3");
    yogurtTitle.textContent = "Yogurt Parfait";
    const yogurtPrc = document.createElement("p");
    yogurtPrc.classList.add("price");
    yogurtPrc.textContent = "$8";
    yogurtDiv.appendChild(yogurtTitle);
    yogurtDiv.appendChild(yogurtPrc);
    yogurt.appendChild(yogurtDiv);
    const yogurtDspt = document.createElement("p");
    yogurtDspt.textContent = "Greek yogurt layered between fresh fruit, topped with house-made granola and a drizzle of honey";
    yogurt.appendChild(yogurtDspt);
    appList.appendChild(yogurt);

    const bagel = document.createElement("div");
    bagel.classList.add("menu-item");
    const bagelDiv = document.createElement("div");
    bagelDiv.classList.add("top");
    const bagelTitle = document.createElement("h3");
    bagelTitle.textContent = "Bagel";
    const bagelPrc = document.createElement("p");
    bagelPrc.classList.add("price");
    bagelPrc.textContent = "$7";
    bagelDiv.appendChild(bagelTitle);
    bagelDiv.appendChild(bagelPrc);
    bagel.appendChild(bagelDiv);
    const bagelDspt = document.createElement("p");
    bagelDspt.textContent = "Bagel: choice of plain, cinnamon raisin, or everything, with topping: cream cheese, avocado, lox, or peanut butter + honey";
    bagel.appendChild(bagelDspt);
    appList.appendChild(bagel);


    menu.appendChild(appList);
    contentDiv.appendChild(menu);
}