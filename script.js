// Typing Effect

const words = ["Web Developer", "Designer", "Programmer"];

let index = 0;
let charIndex = 0;

const typing = document.querySelector(".typing");

function typeEffect() {

  if(charIndex < words[index].length){

    typing.textContent += words[index].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 100);

  }
  else{

    setTimeout(eraseEffect, 1500);

  }

}

function eraseEffect(){

  if(charIndex > 0){

    typing.textContent =
      words[index].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);

  }
  else{

    index++;

    if(index >= words.length){
      index = 0;
    }

    setTimeout(typeEffect, 300);

  }

}

typeEffect();


// DARK LIGHT TOGGLE

const toggle = document.getElementById("toggle");

toggle.onclick = () => {

  document.body.classList.toggle("light");

};