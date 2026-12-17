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
  return choice
}

function showRoundWinner(text) {
  let roundOutcome = document.querySelector('#round-result');
  roundOutcome.textContent = text;
  console.log(text);
}

// plays a single round.
// returns true if the round is tie, else false
function playRound(humanChoice, computerChoice) {
  // =============================================
  let humanScore = 0;
  let computerScore = 0;
  // =============================================

  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();
  let tie = false;

  if (computerChoice === 'rock') {
    if (humanChoice === 'paper') {
      humanScore += 1;
      showRoundWinner('You win this round! paper beats rock')
    } else if (humanChoice === 'scissors') {
      computerScore += 1;
      showRoundWinner('You lose this round! rock beats scissors')
    } else if (humanChoice === 'rock') {
      tie = true
      showRoundWinner('Tie! rock - rock')
    }
  }

  if (computerChoice === 'paper') {
    if (humanChoice === 'paper') {
      tie = true;
      showRoundWinner('Tie! paper - paper')
    } else if (humanChoice === 'scissors') {
      humanScore += 1;
      showRoundWinner('You win this round! scissors beats paper')
    } else if (humanChoice === 'rock') {
      computerScore += 1;
      showRoundWinner('You lose this round! paper beats rock')
    }
  }

  if (computerChoice === 'scissors') {
    if (humanChoice === 'paper') {
      computerScore += 1;
      showRoundWinner('You lose this round! scissors beat paper')
    } else if (humanChoice === 'scissors') {
      tie = true;
      showRoundWinner('Tie! scissors - scissors')
    } else if (humanChoice === 'rock') {
      humanScore += 1;
      showRoundWinner('You win this round! rock beats scissors')
    }
  }

  return tie;
}

// plays a full game (five not tie rounds)
function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  while ((humanScore + computerScore) < 5) {
    let humanSelection = getHumanChoice()
    let computerSelection = getComputerChoice()
    console.log(`Choices: computer ${computerSelection} | you ${humanSelection}`);

    playRound(humanSelection, computerSelection)
    console.log(`Scores: human ${humanScore} | computer ${computerScore}`);
  }

  let winner = (humanScore > computerScore) ? 'The human' : 'The Monster';
  console.log();
  console.log(`${winner} wins the game ${(humanScore > computerScore) ? humanScore : computerScore} to ${(humanScore > computerScore) ? computerScore : humanScore}`);
}

// playGame()

const buttons = document.querySelectorAll('button');
for (let button of buttons) {
  button.addEventListener('click', e => handleButtonClick(e))
}
function handleButtonClick(e) {
  let humanChoice = e.target.id;
  let computerChoice = getComputerChoice()
  playRound(humanChoice, computerChoice);
}