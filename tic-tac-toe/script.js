const board = document.getElementById('board');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const clearScoresBtn = document.getElementById('clearScores');
const scoreXSpan = document.getElementById('scoreX');
const scoreOSpan = document.getElementById('scoreO');

let boardState = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let scoreX = 0;
let scoreO = 0;

const winCombinations = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];


function updateStatus(msg){
  statusDiv.textContent = msg;
}


function checkWinner(){
  for(let combo of winCombinations){
    const [a,b,c] = combo;
    if(boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]){
      highlightCells(combo);
      updateScore(boardState[a]);
      updateStatus(`Player ${boardState[a]} Wins!`);
      gameOver = true;
      return true;
    }
  }
  if(!boardState.includes('')){
    updateStatus("It's a Tie!");
    gameOver = true;
    return false;
  }
  return false;
}


function highlightCells(combo){
  combo.forEach(i => {
    document.querySelector(`.cell[data-index='${i}']`).classList.add('win');
  });
}


function updateScore(player){
  if(player === 'X'){
    scoreX++;
    scoreXSpan.textContent = `Player X: ${scoreX}`;
  } else {
    scoreO++;
    scoreOSpan.textContent = `Player O: ${scoreO}`;
  }
}


function handleClick(e){
  const index = e.target.dataset.index;
  if(boardState[index] === '' && !gameOver){
    boardState[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    if(!checkWinner()){
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      updateStatus(`Player ${currentPlayer}'s Turn`);
    }
  }
}


function restartGame(){
  boardState.fill('');
  document.querySelectorAll('.cell').forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('win');
  });
  currentPlayer = 'X';
  gameOver = false;
  updateStatus(`Player ${currentPlayer}'s Turn`);
}


function clearScores(){
  scoreX = 0;
  scoreO = 0;
  scoreXSpan.textContent = `Player X: 0`;
  scoreOSpan.textContent = `Player O: 0`;
  restartGame();
}


document.querySelectorAll('.cell').forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', restartGame);
clearScoresBtn.addEventListener('click', clearScores);