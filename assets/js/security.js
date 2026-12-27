let password = prompt("Entrez le mot de passe :");
const res = await fetch("http://localhost:5050/check", {
    method: "POST",
    headers: { "Content-Type": "text/plain; charset=utf-8" },
    body: password,
});

const estValide = (await res.text()) === "true";
console.log(estValide);