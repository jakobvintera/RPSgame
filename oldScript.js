// Track points of human & computer
let computerScore = 0;
let humanScore = 0;


const rockButton = document.querySelector("#rockBtn");
const paperButton = document.querySelector("#paperBtn");
const scissorsButton = document.querySelector("#scissorsBtn");

rockButton.addEventListener("click", playRound);
paperButton.addEventListener("click", playRound);
scissorsButton.addEventListener("click", playRound);




//Compare choices
function playRound(computerChoice) {
  humanChoice = (rockButton.dataset.name || paperButton.dataset.name || scissorsButton.dataset.name)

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
      console.log("Tie, go again!")
    }
}


// Generate computer choice randomly
function getComputerChoice(){
let randomNumber = Math.random();
let computerChoice;
if (randomNumber <= 0.33){
  computerChoice = "ROCK";
} else if(randomNumber > 0.66){
  computerChoice = "PAPER";
} else {
  computerChoice = "SCISSORS";
}
return computerChoice;
}



//Announce winner
if (humanScore === 3) {
alert("Congratulations, you beat the Computer!");
} else if (computerScore === 3){
  alert("Well, you lost to the Computer...");
  } else {}


/*
1. Prompt Player Choice
2. Generate Computer Choice
3. Compare Choices (take choices as arguments)
4. Increase Score of Round Winner
5. Repeat until Game Winner is decided
6. Announce Game Winner


/Play the game (best of 5)
while (humanScore < 3 && computerScore < 3) {
  let computerChoice = getComputerChoice();
  let humanChoice = getHumanChoice();
  console.log(`Computer chose: ${computerChoice} and you chose: ${humanChoice}`);
  playRound(humanChoice, computerChoice);
  console.log(`Computer:${computerScore}, Human:${humanScore}`);
}
*/
