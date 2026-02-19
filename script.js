/*
1. Prompt Player Choice
2. Generate Computer Choice
3. Compare Choices (take choices as arguments)
4. Increase Score of Round Winner
5. Repeat until Game Winner is decided
6. Announce Game Winner

*/


// Track points of human & computer
let computerScore = 0;
let humanScore = 0;


//Compare choices
function playRound(humanChoice, computerChoice) {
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
      console.log("Tie, go again!") //(humanChoice === computerChoice)
    }
}

// Prompt player choice
function getHumanChoice(){
  while (true){
    let humanChoice = prompt("Choose: ROCK, PAPER or SCISSORS!");

    if (humanChoice == null){
    alert("You canceled, the game restarts now :D");
    continue;}

    humanChoice = humanChoice.toUpperCase()

    if (humanChoice === "ROCK" || humanChoice === "PAPER" || humanChoice === "SCISSORS") {
      return humanChoice;

    } else {
      alert("Wrong input!");
    }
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


//Play the game (best of 5)
while (humanScore < 3 && computerScore < 3) {
  let computerChoice = getComputerChoice();
  let humanChoice = getHumanChoice();
  console.log(`Computer chose: ${computerChoice} and you chose: ${humanChoice}`);
  playRound(humanChoice, computerChoice);
  console.log(`Computer:${computerScore}, Human:${humanScore}`);
}


//Announce winner
if (humanScore === 3) {
alert("Congratulations, you beat the Computer!");
} else if (computerScore === 3){
  alert("Well, you lost to the Computer...");
  } else {}
