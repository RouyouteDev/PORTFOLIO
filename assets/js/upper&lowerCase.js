console.log("[DEBUG]: upper&lowerCase.js executé")
const elts = document.querySelectorAll(".eltmargin")


elts.forEach((elt)=>
    animation(elt)
)

function animation(elt){
    elt.addEventListener("mouseenter", (event) =>{
        let word = event.target.textContent.split('');
        let time = 100
    
        for (let i = 0; i <= word.length-1; i += 1){
            word[i] = word[i].toUpperCase()
            let currentWord = word.join("")
            setTimeout(()=>{
                updateWord(currentWord)
            }, time)
            time += 100
        }
    })
    
    elt.addEventListener("mouseleave", (event) =>{
        let word = event.target.textContent.split('');
        let time = 2000
    
        for (let i = 0; i <= word.length-1; i += 1){
            word[i] = word[i].toLowerCase()
            let currentWord = word.join("")
            setTimeout(()=>{
                updateWord(currentWord)
            }, time)
            time += 200
        }
    })

    function updateWord (word){
        elt.textContent = word
    }
}