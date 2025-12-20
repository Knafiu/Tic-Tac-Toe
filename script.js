///data
///function that returns a object with an array [[_,_,_][_,_,_][_,_,_]]
//function that inputs player 1 option in array and must check to see that it is available
//function that inputs computer option in array by random and must check to see that it is available
///function that checks to see if someone has won the game
///gameboard object
///player object
function gameboard(){
    let board = [["_","_","_"],["_","_","_"],["_","_","_"]];
    function reset(){
        board = [["_","_","_"],["_","_","_"],["_","_","_"]];
        return board;
    }
    function getBoard(){
        return board;
    }
    function place(row, col, area){ 
        if ((row >=0 && row <3) && (col >=0 && col<3) && (board[row][col] === "_")){
            board[row][col] = area;
            return true;
        }
        return false;
        
    }
    function verticalWin(val){
        if (board[0][0]== val && board[1][0] == val && board[2][0]== val){
            return true;
        }
        else if (board[0][1]== val && board[1][1] == val && board[2][1]== val){
            return true;
        }
        else if (board[0][2]== val && board[1][2] == val && board[2][2]== val){
            return true;
        }
        else{
            return false;
        }
    }
    function horizontalWin(val){
        if (board[0][0]== val && board[0][1] == val && board[0][2]== val){
            return true;
        }
        else if (board[1][0]== val && board[1][1] == val && board[1][2]== val){
            return true;
        }
        else if (board[2][0]== val && board[2][1] == val && board[2][2]== val){
            return true;
        }
        else{
            return false;
        }
    }
    function diagonalWin(val){
        if (board[0][0] == val && board[1][1] == val && board[2][2] == val){
            return true;
        }
        else if (board[2][0] == val && board[1][1] == val && board[0][2]== val){
            return true;
        }
        else{
            return false;
        }
    }
    
    function checkWin(val){
        if (diagonalWin(val) || horizontalWin(val) || verticalWin(val)){
            return true;
        }
        return false;
    }
    
    function checkTie(){
        for (let i = 0; i < 3; i++){
            for (let j=0; j < 3; j++){
                if (board[i][j] === "_"){
                    return false;
                }
            }
        }
        return true;
    }
    return {getBoard, reset, place, checkWin, checkTie};

}

function gameControl(player1Name, player2Name){
    const game = gameboard();
    function createPlayer(name, mark){
        return {name, mark};
    }
    const player1 = createPlayer(player1Name, "X");
    const player2 = createPlayer(player2Name, "O");
    let isGameOver = false;
    let currentPlayer = player1;
    function getCurrentPlayer(){
        return currentPlayer.mark;
    }
    ///Create a make a move function that takes in currentplayer and has a click event and if click happens ui gets updaated
    function playRound(row, col){
        if (isGameOver){
            return false;
        }
        if (game.place(row, col, currentPlayer.mark)){
            if (game.checkWin(currentPlayer.mark)){
                console.log(currentPlayer.mark + " won!");
                isGameOver = true;
                alert(`${currentPlayer.mark} won!`);
            }
            else if ((game.checkTie())){
                isGameOver = true;
                console.log(game.getBoard());
                console.log("It's a tie!");
                alert("It's a Tie!");
            }
            else{
                if (currentPlayer === player1){
                    currentPlayer = player2;
                }
                else{
                    currentPlayer = player1;
                }
            }
            return true;
        } 
        return false;
    }
    return {playRound, getCurrentPlayer};
}
///ui display


///event listeners

const start = document.querySelector(".start");
start.addEventListener("click", (e)=>{
    const firstPlayer = document.getElementById("Player1");
    const secondPlayer = document.getElementById("Player2");
    const front = document.querySelector(".front");
    const game = document.querySelector(".game");
    front.classList.add("hidden");
    game.classList.remove("hidden");
    const control = gameControl(firstPlayer.value, secondPlayer.value);
    
    let pos = document.querySelectorAll(".cell");
    pos.forEach((cell)=>{
        cell.addEventListener("click", (e)=>{
            const mark = control.getCurrentPlayer()
            const row = e.target.dataset.row;
            const col = e.target.dataset.col;
            if(control.playRound(Number(row), Number(col))){
                cell.textContent = mark;
            }
        })
    })  
})
