console.log("[DEBUG]: windowsPWS.js chargé");
const hiddenContent = document.querySelectorAll(".hidden");

hiddenContent.forEach((element) => {
    element.addEventListener("click", (event) => {
        windowDiv.style.display = "block";
    }); 
});


const windowDiv = document.createElement("div");
windowDiv.classList.add("window-ask-password");

const imgsContainer = document.createElement("div");
imgsContainer.classList.add("imgs-container");

const img1 = document.createElement("img");
img1.src = "./assets/imgs/Cgreen.png";
imgsContainer.appendChild(img1);

const img2 = document.createElement("img");
img2.src = "./assets/imgs/Corange.png";
imgsContainer.appendChild(img2);

const img3 = document.createElement("img");
img3.src = "./assets/imgs/Cred.png";
imgsContainer.appendChild(img3);


img3.addEventListener("click", () => {
    windowDiv.style.display = "none";
});
windowDiv.appendChild(imgsContainer);

windowDiv.appendChild(document.createElement("p")).textContent = "Mot de passe requis pr accerder au contenu:";

const passwordInput = document.createElement("input");
passwordInput.type = "password";
passwordInput.placeholder = "Mot de passe";
passwordInput.id = "password-input";

const submitBTN = document.createElement("button");
submitBTN.textContent = "Valider";
submitBTN.classList.add("submit-btn");

const inputDiv = document.createElement("div");
inputDiv.classList.add("input-div");
inputDiv.appendChild(passwordInput);
inputDiv.appendChild(submitBTN);

windowDiv.appendChild(inputDiv);
windowDiv.style.display = "none";

const maintContent = document.querySelector("main");
maintContent.appendChild(windowDiv);