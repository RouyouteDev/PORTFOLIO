console.log("[DEBUG]: security.js exécuté");

async function verifierMotDePasse() {
    const password = prompt("Entrez le mot de passe :");
    if (password === null || password === "") return; 

    try {
        const res = await fetch("http://localhost:5050/check", {
            method: "POST",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
            body: password,
        });

        const estValide = (await res.text()) === "true";
        console.log(estValide);
        return estValide;
    }
    catch (err) {
        console.error("[DEBUG]: erreur réseau", err);
        return false;
    }
}

verifierMotDePasse();