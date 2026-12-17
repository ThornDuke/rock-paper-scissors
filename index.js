let humanScore = 0;
let computerScore = 0;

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

function showRoundWinner(text) {
  let roundOutcome = document.querySelector('#round-result');
  roundOutcome.textContent = text;
  console.log(text);
}

// plays a single round.
// returns true if the round is tie, else false
function playRound(humanChoice, computerChoice) {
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

function showScores(humanScore, computerScore) {
  let humanScoreDisplay = document.querySelector('#you-score')
  let computerScoreDisplay = document.querySelector('#computer-score')

  humanScoreDisplay.textContent = humanScore;
  computerScoreDisplay.textContent = computerScore;

  console.log(`Scores: human ${humanScore} | computer ${computerScore}`);
}

function proclaimWinner(humanScore, computerScore) {
  let winner = (humanScore > computerScore) ? 'The human' : 'The Monster';

  let resultContainer = document.querySelector('#result-container');
  resultContainer.textContent = `${winner} wins the game ${(humanScore > computerScore) ? humanScore : computerScore} to ${(humanScore > computerScore) ? computerScore : humanScore}`;
}

function disableButtons() {
  const buttons = document.querySelectorAll('#button-container button');
  for (let button of buttons) {
    button.disabled = true;
  }
}

const buttons = document.querySelectorAll('#button-container button');
for (let button of buttons) {
  button.addEventListener('click', e => handleButtonClick(e))
}
function handleButtonClick(e) {
  let humanChoice = e.target.id;
  let computerChoice = getComputerChoice()
  playRound(humanChoice, computerChoice);
  showScores(humanScore, computerScore);
  
  if ((humanScore + computerScore) >= 5) {
    proclaimWinner(humanScore, computerScore);
    disableButtons()
    newGameButton.disabled = false;
  }
}

const newGameButton = document.querySelector('#new-game');
newGameButton.addEventListener('click', (e) => {
  humanScore = 0;
  computerScore = 0;
  showScores(humanScore, computerScore);
  for (let button of buttons) {
    button.disabled = false;
  }
  e.target.disabled = true;
})