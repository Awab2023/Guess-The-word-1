// setting game

let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} Game Created By Elzero Web School`;

// Setting Game options
let numberOffTries = 6;
let numberOffLetters = 6;
let currentTry = 1;
let numberOfHints = 2;


// Manage Words
let wordToGuess = "";
let words = [
    "Zubair",
    "Talhah",     "Khalid", 
    "Harith",     "Suhayl",
    "Abdull",     "Hassan", 
    "Husayn",     "Muslim", 
    "Qassim",     "Salman",
    "Yazdan" 
];


wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let messagArea = document.querySelector(".message")

// Manage Hints
document.querySelector(".hint span").innerHTML = numberOfHints;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHint);

function genertInput(){
    const inputContainer = document.querySelector(".inputs");

    for (let i = 1; i <= numberOffTries; i++){
       const tryDiv = document.createElement("div");
       tryDiv.classList.add(`try-${i}`);
       tryDiv.innerHTML = `<span>Try ${i} </span>`;
       
       // Create Inputes
       if(i !== 1)tryDiv.classList.add("disabled-inputs");

       for (let j = 1; j <= numberOffLetters; j++){
        const input = document.createElement("input");
        input.type = "text";
        input.id =`guess-${i}-letter-${j}`;
        input.setAttribute("maxlength","1");
        tryDiv.appendChild(input)
       }
       inputContainer.appendChild(tryDiv);
    }
     // focus on first input 
    inputContainer.children[0].children[1].focus();
    // Disable All Input Except First One
    let inputsInDisableDive = document.querySelectorAll(".disabled-inputs input");

    inputsInDisableDive.forEach((input)=>(input.disabled = true));


    let inputs = document.querySelectorAll("input");

    inputs.forEach((input,index)=>{

      // convert Input To Uppercase

    input.addEventListener("input", function(){
     this.value = this.value.toUpperCase()

     const nextInput = inputs[index + 1];
     if (nextInput) nextInput.focus();
    }) 

    input.addEventListener("keydown", function(event){
      let currentIndex = Array.from(inputs).indexOf(event.target);
      if(event.key === "ArrowRight") {
        const nextInput = currentIndex + 1;
        if(nextInput < inputs.length) inputs[nextInput].focus();
      }
      if(event.key === "ArrowLeft") {
        const prevInput = currentIndex - 1;
        if(prevInput >= 0 ) inputs[prevInput].focus();
      }
      
    }) 

    })
    
}


const guessButton = document.querySelector(".check");
guessButton.addEventListener("click",handleGuesses)
console.log(wordToGuess)

function handleGuesses(){
    let successGuess = true;
     
    for (let i = 1; i <= numberOffLetters; i++){
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();
        const actuleLetter = wordToGuess[i - 1];
        // Game Logic
        if (letter === actuleLetter){
            // Letter is correct and in place
         inputField.classList.add("yes-in-place")
        }else if (wordToGuess.includes(letter) && letter !== "") {

            inputField.classList.add("not-in-place");
            successGuess = false;
        }else{
            inputField.classList.add("no")
            successGuess = false;
        }
    }
   

    // Check if User Win Or Lose
    if(successGuess){
        messagArea.innerHTML = `You Win The Word Is <span>${wordToGuess}</span>`;
        


        // Add Disabled Class On all Try Divs
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"))

        // Disabled Guess Button
        guessButton.disabled = true;
        getHintButton.disabled = true;
    } else{
        document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInputs.forEach((input) => (input.disabled = true));

        currentTry++;

        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInputs.forEach((inpts) => (inpts.disabled = false))
         
        let el = document.querySelector(`.try-${currentTry}`)
        if (el){
          document.querySelector(`.try-${currentTry}`).classList.remove("disabled-inputs");
          el.children[1].focus();
        }else{
            guessButton.disabled = true;
            getHintButton.disabled = true;
            messagArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`
        }
    }

}

function getHint(){
    if (numberOfHints > 0) {
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    }
    if (numberOfHints === 0){
        getHintButton.disabled = true;
    }

    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");

    if (emptyEnabledInputs.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        const randomInput = emptyEnabledInputs[randomIndex];
        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);

        if (indexToFill !== -1) {
        randomInput.value = wordToGuess[indexToFill].toUpperCase();
      }
    }

}

function handleBackspace(event){
    if(event.key === "Backspace"){

       const inputs = document.querySelectorAll("input:not([disabled])");
       const currentIndex = Array.from(inputs).indexOf(document.activeElement);

       if (currentIndex > 0){

       const currentInput = inputs[currentIndex];
       const prevInput =  inputs[currentIndex-1];
        currentInput.value = "";
        // prevInput.value = "";
        prevInput.focus();
       }
    }

}

document.addEventListener("keydown", handleBackspace)
window.onload = function () {
    genertInput();
}