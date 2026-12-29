console.log("[DEBUG]: security.js exécuté");
const FIREBASE_NGROK_URL = "https://rouyoute-portfolio-default-rtdb.europe-west1.firebasedatabase.app/ngrokKEY.json";
let valuesElts = null;

async function verifierMotDePasse(){
    const password = prompt("Pour accerder a ces données entrez le mot de passe:");
    if (password === null || password === ""){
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
            return null;
        };

        const data = await res.json();
        valuesElts = data.valuesElts ?? null;
        return valuesElts;
    }
    catch (err){
        console.error("[DEBUG]: erreur réseau", err);
        return null;
    };
}

let isPasswordOk = false;
const hiddenContent = document.querySelectorAll(".hidden");
hiddenContent.forEach((element) => {
    
    element.addEventListener("click", async () => {
        if (isPasswordOk){
            return;
        }
        const data = await verifierMotDePasse();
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
        };
    });
});