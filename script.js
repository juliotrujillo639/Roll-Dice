//concept covered are :
//modify classList
//math.random
//innerText
//setTimeout
let diceElement = document.getElementById("dice");
let audio = document.getElementById("audio");
let luckyNumber = document.getElementById("luckyNumber");
function roll() {
  audio.play();
  let number = Math.floor(Math.random() * 6) + 1;
  diceElement.classList.add("spin");
  diceElement.innerText = "Rolling";
  setTimeout(function () {
    diceElement.classList.remove("spin");
    diceElement.innerText = number;
    luckyNumber.innerText = `your lucky number is ${number}`;
  }, 1000);
}
