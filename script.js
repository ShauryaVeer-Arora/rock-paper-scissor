console.log("Hello World");
function getComputerChoice() {
  let number = Math.floor(Math.random() * 3);
  if (number === 0) return "rock";
  else if (number === 1) return "paper";
  else return "scissors";
}
function getHumanChoice() {
  let humanchoice = prompt("Enter rock,paper or scissors", "");
  return humanchoice;
}
let humanScore = 0,
  computerScore = 0;
function playRound(humanChoice, computerChoice) {
  humanChoice = getHumanChoice();
  computerChoice = getComputerChoice();
  humanChoice = humanChoice.toLowerCase();
  if (
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    computerScore++;
    console.log("Computer wins this round");
  } else if (
    (computerChoice === "rock" && humanChoice === "paper") ||
    (computerChoice === "paper" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "rock")
  ) {
    humanScore++;
    console.log("Human wins this round");
  }
}
for (let i = 0; i < 5; i++) {
  playRound();
}
if (humanScore > computerScore) console.log("Human wins");
else if (computerScore > humanScore) console.log("Computer wins");
else console.log("Its a tie");
