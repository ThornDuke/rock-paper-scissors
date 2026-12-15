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
