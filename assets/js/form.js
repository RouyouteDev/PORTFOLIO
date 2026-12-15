console.log("[DEBUG]: form.js executé")
const inputName = document.querySelector("#name")
const msgName = document.querySelector(".msg-name")

const inputMail = document.querySelector("#email")
const msgMail = document.querySelector(".msg-email")

const inputMsg = document.querySelector("#message")
const msgMsg = document.querySelector(".msg-message")

inputName.addEventListener("input", (event) => {
    const nameRegex = /^[A-Za-z]{3,}$/;
    if (nameRegex.test(event.target.value)){
        event.target.classList.remove("form-input-invalid")
        event.target.classList.add("form-input-valid")
        msgName.textContent = "Nom valide."
        msgName.style.color = "green"
    }
    else{
        event.target.classList.remove("form-input-valid")
        event.target.classList.add("form-input-invalid")
        msgName.textContent = "Nom invalide. charactère de a-Z uniquement et minimum 3 charactères."
        msgName.style.color = "red"
    }
})

inputMail.addEventListener("input", (event) =>{
	const mailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (mailRegex.test(event.target.value)){
        event.target.classList.remove("form-input-invalid")
        event.target.classList.add("form-input-valid")
        msgMail.textContent = "Mail valide."
        msgMail.style.color = "green"
    }
    else{
        event.target.classList.remove("form-input-valid")
        event.target.classList.add("form-input-invalid")
        msgMail.textContent = "Mail invalide."
        msgMail.style.color = "red"
    }
})


inputMsg.addEventListener("input", (event) =>{
    const msgRegex = /^[\s\S]{1,280}$/;
    if (msgRegex.test(event.target.value)){
        event.target.classList.remove("form-input-invalid")
        event.target.classList.add("form-input-valid")
        msgMsg.textContent = "Message valide."
        msgMsg.style.color = "green"
    }
    else{
        event.target.classList.remove("form-input-valid")
        event.target.classList.add("form-input-invalid")
        msgMsg.textContent = "Message invalide."
        msgMsg.style.color = "red"
    }
})
