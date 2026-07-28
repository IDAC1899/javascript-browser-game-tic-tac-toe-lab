/*-------------------------------- Constants --------------------------------*/
const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.getElementById('message');



/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;

const winningCombos = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6]
];


/*------------------------ Cached Element References ------------------------*/
let resetBtnEl = document.getElementById('reset');

if (!resetBtnEl) {
	resetBtnEl = document.createElement('button');
	resetBtnEl.id = 'reset';
	resetBtnEl.textContent = 'Reset';
	document.body.appendChild(resetBtnEl);
}

/*-------------------------------- Functions --------------------------------*/

function render() {
	updateBoard();
	updateMessage();
}

function updateBoard() {
	board.forEach((val, idx) => {
		const sq = squareEls[idx];
		sq.textContent = val;
	});
}

function updateMessage() {
	if (!winner && !tie) {
		messageEl.textContent = `Turn: ${turn}`;
		return;
	}
	if (!winner && tie) {
		messageEl.textContent = `It's a tie!`;
		return;
	}
	messageEl.textContent = `Congrats ${winner} wins!`;
}

function init() {
	board = ['', '', '', '', '', '', '', '', ''];
	turn = 'X';
	winner = false;
	tie = false;
	render();
}

function placePiece(index) {
	board[index] = turn;
	console.log(board);
}

function checkForWinner() {
	winningCombos.forEach(combo => {
		const [a, b, c] = combo;
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			winner = board[a];
		}
	});
}




/*----------------------------- Event Listeners -----------------------------*/

function handleClick(evt) {
	const sq = evt.target;
	const squareIndex = Array.from(squareEls).indexOf(sq);
	if (squareIndex === -1) return;
	if (board[squareIndex] || winner) return;

	placePiece(squareIndex);
	checkForWinner();
	checkForTie();
	switchPlayerTurn();
	render();
}
function checkForTie() {
	if (winner) return;
	if (board.every(cell => cell)) {
		tie = true;
	}
	console.log('tie', tie);
}

function switchPlayerTurn() {
	if (winner) return;
	turn = turn === 'X' ? 'O' : 'X';
	console.log('turn', turn);
}

squareEls.forEach(sq => sq.addEventListener('click', handleClick));
if (resetBtnEl) resetBtnEl.addEventListener('click', init);
init();
