/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll(".sqr")
const messageEl = document.querySelector("#message")
const resetBtnEl = document.querySelector("#reset")

console.log(squareEls)
console.log(messageEl)
console.log(resetBtnEl)

/*-------------------------------- Constants --------------------------------*/

const board = [
    "", "", "",
    "", "", "",
    "", "", ""]

const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

/*---------------------------- Variables (state) ----------------------------*/

let turn = "🥨"
let winner = false
let tie = false

/*-------------------------------- Functions --------------------------------*/

function render() {

    updateMessage()
    updateBoard()

}

function updateBoard() {
    board.forEach((cell, index) => {
        squareEls[index].textContent = cell
    })
}

function updateMessage() {
    if (winner === false && tie === false) {
        messageEl.textContent = ("It's " + turn + " turn")
    } else if (winner === false && tie === true) {
        messageEl.textContent = ("So close, it's a tie!")
    } else { messageEl.textContent = (`Congratulations, ${turn} wins!`) }
}

function init() {
    board.fill("")

    turn = "🥨"
    winner = false
    tie = false

    render()

}

function handleClick(event) {
    const squareIndex = Number(event.target.id)

    if (winner) return
    if (board[squareIndex] !== "") return

    placePiece(squareIndex)
    checkForWinner()
    checkForTie()
    switchPlayerTurn()

    render()
}

function placePiece(index) {
    board[index] = turn
}

function checkForWinner() {
    winningCombos.forEach(combo => {
        const [a, b, c] = combo

        if (board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]) {
            winner = true
            return
        }
    })
}

function checkForTie() {
    if (winner) return

    tie = board.every(cell => cell !== "")
}

function switchPlayerTurn() {
    if (winner) return 

    turn = turn === "🥨" ? "🍩" : "🥨"

}

init()

/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach(square => {
    square.addEventListener("click", handleClick)
})

resetBtnEl.addEventListener("click", init)