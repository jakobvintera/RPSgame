const rockButton = document.querySelector("#rockBtn");
const paperButton = document.querySelector("#paperBtn");
const scissorsButton = document.querySelector("#scissorsBtn");
const roundResult = document.querySelector(".result");
const currentHumanScore = document.querySelector(".humanScore");
const currentComputerScore = document.querySelector(".computerScore");

rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);

let computerScore = 0;
let humanScore = 0;

//Compare choices & play game until end, then announce winner
function playRound(e) {
  let computerChoice = getComputerChoice();
  let humanChoice = e.target.dataset.name;

  if (humanChoice === "ROCK" && computerChoice === "PAPER"){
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
    alert("Tie, go again!")
  }

  console.log(`Computer chose: ${computerChoice} and you chose: ${humanChoice}`);
  console.log(`Computer:${computerScore}, Human:${humanScore}`);

    if (humanScore === 3) {
      alert("Congratulations, you beat the Computer!");
      } else if (computerScore === 3){
      alert("Well, you lost to the Computer...");
      } else {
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



/*
1. Register Player Choice
2. Generate Computer Choice
3. Compare Choices
4. Increase Score of Round Winner
5. Repeat until Game Winner is decided
6. Announce Game Winner
*/
