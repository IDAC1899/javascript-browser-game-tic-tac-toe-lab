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


}


/*----------------------------- Event Listeners -----------------------------*/

function handleClick(evt) {
	const sq = evt.target;
	const squareIndex = Array.from(squareEls).indexOf(sq);
	if (squareIndex === -1) return;
	if (board[squareIndex] || winner) return;

	placePiece(squareIndex);
	getWinner();
	getTie();
	switchPlayer();
	render();
}

function placeMove(idx) {
	board[idx] = turn;
}

function getWinner() {
	winningCombos.forEach(combo => {
		const [a, b, c] = combo;
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			winner = board[a];
		}
	});
}

function getTie() {
	if (!winner && board.every(cell => cell)) {
		tie = true;
	}
}

function switchPlayer() {
	if (!winner) {
		turn = turn === 'X' ? 'O' : 'X';
	}
}

squareEls.forEach(sq => sq.addEventListener('click', handleClick));
init();


