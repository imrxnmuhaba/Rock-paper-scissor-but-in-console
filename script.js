// function getHumanChoice() {
// //   let input = prompt('Write Rock, Paper, or Scissor' , '').toUpperCase()
//   // in the above variable as u can see we set any of the entries to upper case so it wont be case sensitive


//   if (input === 'ROCK') {
//     return 'ROCK'
// } else if (input === 'PAPER') {
//     return 'PAPER'
//  } else if(input === 'SCISSOR') {
//     return 'SCISSOR'
//   }
//   else{
//     alert('wrong input, try again');
//     return getHumanChoice();
//   }
// }

function getComputerChoice(max) {

  randomIndex = Math.floor(Math.random() * max);
  if (randomIndex === 0) {
   return "ROCK"
  } else if( randomIndex === 1) {
   return 'PAPER'
  } else{
     return 'SCISSOR'
    }
}
    

function playRound(humanChoice, computerChoice) {

   if (humanChoice === computerChoice) {
    return 'tie'
  } else  if (humanChoice === 'ROCK' && computerChoice === 'PAPER') {
    return 'lose'
  } else if (humanChoice === 'ROCK' && computerChoice === 'SCISSOR') {
    return 'win'
  } else if (humanChoice === 'SCISSOR' && computerChoice === 'PAPER') {
    return 'win'
  } else if (humanChoice === 'SCISSOR' && computerChoice === 'ROCK') {
    return 'lose'
  } else if (humanChoice === 'PAPER' && computerChoice === 'ROCK') {
    return 'win'
  } else if (humanChoice === 'PAPER' && computerChoice === 'SCISSOR') {
    return 'lose'
  } 
}

let humanScore = 0
let computerScore = 0
  
  function surprise() {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: {y: 0.18, x:0.1}
    })
  }



// Call playRound(), store its result in a variable, and use that variable in your if/else conditions.

let rock = document.getElementById('rock')
let paper = document.querySelector('#paper')
let scissor = document.getElementById('scissor')
let par = document.querySelector('.result');
let score = document.querySelector('.score');
let winner = document.querySelector('.winner');
let reset = document.querySelector('.reset');

  function scoreBoard() {
  score.textContent = `Human: ${humanScore} - Computer: ${computerScore}`
  par.textContent = `Result: ${result}`;
} 

  rock.addEventListener('click', rocked);
  function rocked(e){
    computer = getComputerChoice(3)
    result =playRound('ROCK', computer)
    if(result == 'win') {
      humanScore +=1
    } else if(result == 'lose'){
      computerScore +=1;
    }
    scoreBoard();

    showWinner();
  }
  paper.addEventListener('click', papered);
  function papered(e){
    computer = getComputerChoice(3)
    result = playRound('PAPER', computer)
        if(result == 'win') {
      humanScore +=1
    } else if(result == 'lose'){
      computerScore +=1;
    }
    scoreBoard();

    showWinner();
  }
  scissor.addEventListener('click', scissored);
  function scissored(e){
    computer = getComputerChoice(3)
    result = playRound('SCISSOR', computer)
        if(result == 'win') {
      humanScore +=1
    } else if(result == 'lose'){
      computerScore +=1;
    }
    scoreBoard();
    
    showWinner();
  }

  function showWinner(){ 
     if (humanScore == 5 || computerScore == 5 ){
  paper.removeEventListener('click', papered);
  rock.removeEventListener('click', rocked);
  scissor.removeEventListener('click', scissored);

  if(humanScore == 5) {
  winner.textContent = 'Human won';
  surprise();
  } else if(computerScore == 5){
  winner.textContent = 'Computer won';
  surprise();
    }
  };
}

reset.addEventListener('click', cleared)
function cleared(){

  humanScore = 0;
  computerScore = 0;
  result = '';
  scoreBoard();
  winner.textContent = '';
  //First remove the event listener
  paper.removeEventListener('click', papered);
  rock.removeEventListener('click', rocked);
  scissor.removeEventListener('click', scissored);
  // Then add the event listener
  paper.addEventListener('click', papered);
  rock.addEventListener('click', rocked);
  scissor.addEventListener('click', scissored);
  
};
