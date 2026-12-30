console.log("[DEBUG]: security.js exécuté");
const FIREBASE_NGROK_URL = "https://rouyoute-portfolio-default-rtdb.europe-west1.firebasedatabase.app/ngrokKEY.json";
let valuesElts = null;

async function verifierMotDePasse(password){
    if (password === null || password === ""){
        windowDiv.style.display = "none";
        return null
    };

    try{
        const ngrokKey = await (await fetch(FIREBASE_NGROK_URL)).json();
        const res = await fetch(`${ngrokKey}/check`, {
            method: "POST",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
            body: password,
        });

        if (!res.ok){
            windowDiv.style.display = "none";
            alert("Mot de passe incorrect !");
            return null;
        };

        const data = await res.json();
        valuesElts = data.valuesElts ?? null;
        windowDiv.style.display = "none";
        alert("Mot de passe correct !");
        return valuesElts;
    }
    catch (err){
        console.error("[DEBUG]: erreur réseau", err);
        windowDiv.style.display = "none";
        alert("Erreur réseau, veuillez réessayer plus tard.");
        return null;
    };
}

let isPasswordOk = false;
const hiddenContent = document.querySelectorAll(".hidden");
let pws_value = "";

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
windowDiv.appendChild(document.createElement("p")).textContent = "Mot de passe requis pour accerder au contenu:";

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

passwordInput.addEventListener("input", (event) => {
    pws_value = event.target.value;
});

submitBTN.addEventListener("click", async () => {
    if (isPasswordOk) return;

    const data = await verifierMotDePasse(pws_value);

    if (!data){
        return;
    }
    else{
        isPasswordOk = true;
    }

    if (isPasswordOk){
        hiddenContent.forEach((elt) => {
            if (elt.classList.contains("cv")){
                elt.children[0].setAttribute("href", data[0][0]);
                elt.children[0].setAttribute("download", data[0][1]);
            }
            if (elt.classList.contains("cvTxt")){
                elt.children[0].textContent = "Grenier Wyatt.pdf";
            }
            if (elt.classList.contains("liMail")){
                elt.children[0].setAttribute("href", data[1][0]);
            }
            if (elt.classList.contains("MailTxt")){
                elt.children[0].textContent = data[1][1];
            }
        });

        windowDiv.style.display = "none"; 
        passwordInput.value = "";
        pws_value = "";
    };
});

hiddenContent.forEach((element) => {
    element.addEventListener("click", () => {
        if (isPasswordOk){
            return;
        }

        windowDiv.style.display = "block";
    });
});