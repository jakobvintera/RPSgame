const rockButton = document.querySelector("#rockBtn");
const paperButton = document.querySelector("#paperBtn");
const scissorsButton = document.querySelector("#scissorsBtn");
const roundResult = document.querySelector(".pResult");
let currentHumanScore = document.querySelector("#humanScore");
let currentComputerScore = document.querySelector("#computerScore");

rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);

let computerScore = 0;
let humanScore = 0;

//Compare and announce choices, then announce winner
function playRound(e) {
  let computerChoice = getComputerChoice();
  let humanChoice = e.target.dataset.name;

  roundResult.textContent= `You chose: ${humanChoice} and the computer chose: ${computerChoice}`;
  currentHumanScore.textContent = humanScore;
  currentComputerScore.textContent = computerScore;

  if (humanScore === 3){
    roundResult.textContent = "Congratulations, you beat the Computer!";
  } else if (computerScore === 3){
    roundResult.textContent = "Well, you lost to the Computer...";
  } else if (humanChoice === "ROCK" && computerChoice === "PAPER"){
    computerScore++;
  } else if (humanChoice === "SCISSORS" && computerChoice === "PAPER"){
    humanScore++;
  } else if(humanChoice === "ROCK" && computerChoice === "SCISSORS"){
    humanScore++;
  } else if(humanChoice === "PAPER" && computerChoice === "ROCK"){
    humanScore++;
  } else if (humanChoice === "PAPER" && computerChoice === "SCISSORS"){
    computerScore++;
  } else if(humanChoice === "SCISSORS" && computerChoice === "ROCK"){
    computerScore++;
  } else {
    roundResult.textContent = "It's a tie, go again!";
  }

}




// Generate computer choice randomly
function getComputerChoice(){
let randomNumber = Math.random();
let computerChoice;
if (randomNumber <= 0.33333){
  computerChoice = "ROCK";
} else if(randomNumber > 0.66666){
  computerChoice = "PAPER";
} else {
  computerChoice = "SCISSORS";
}
return computerChoice;
}
