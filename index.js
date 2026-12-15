// returns a random value between 'rock', 'paper' and 'scissors'
function getComputerChoice() {
  // a random number between 1 an 90
  let randomNumer = Math.ceil(Math.random() * 90 + 1)
  if (randomNumer <= 30) {
    return 'rock'
  }
  else if (randomNumer <= 60) {
    return 'paper'
  }
  else return 'scissors'
}

// opens a prompt and returns the user's choice
function getHumanChoice() {
  let choice = prompt('What is your choice: rock, paper or scissors?')
  console.log(choice);
  return choice
}

let humanScore = 0;
let computerScore = 0;
