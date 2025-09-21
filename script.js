const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const resetBtn = document.getElementById('reset');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameOver = false;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner() {
    for(let condition of winConditions) {
        const [a,b,c] = condition;
        if(board[a] && board[a] === board[b] && board[a] === board[c]) {
            message.textContent = `Player ${currentPlayer} Wins!`;
            isGameOver = true;
            return;
        }
    }
    if(!board.includes("")) {
        message.textContent = "It's a Draw!";
        isGameOver = true;
    }
}

function handleClick(e) {
    const index = e.target.dataset.index;
    if(board[index] === "" && !isGameOver) {
        board[index] = currentPlayer;
        e.target.textContent = currentPlayer;
        checkWinner();
        if(!isGameOver) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            message.textContent = `Player ${currentPlayer}'s turn`;
        }
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    isGameOver = false;
    currentPlayer = "X";
    message.textContent = `Player X's turn`;
    cells.forEach(cell => cell.textContent = "");
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', resetGame);
