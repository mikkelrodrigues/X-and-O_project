let boxes = document.querySelectorAll(".box");
let turn = true;
let para = document.querySelector("p");
let count = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]

                                    // functions


const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const resetGame = () => {
    turn = true;
    enableBoxes();
    count = 0;
    para.innerText = "";
    newGame();
}

const gameDraw = () => {
    para.innerText = "THE GAME IS A DRAW 🤝";
    gameOver();
}



const computerMove = () => {
  
    let availableBoxes = [];
    boxes.forEach((box, index) => {
        if (box.innerText === "") {
            availableBoxes.push(index);
        }
    });

   
    if (availableBoxes.length > 0) {
        let randomIndex = Math.floor(Math.random() * availableBoxes.length);
        let computerBoxIndex = availableBoxes[randomIndex];
        let computerBox = boxes[computerBoxIndex];

        computerBox.innerText = "X";
        computerBox.style.color = "red";
        computerBox.disabled = true;

        count++;

        
        let isWinner = checkWinner();
        if (count === 9 && !isWinner) {
            gameDraw();
        } else {
            
            turn = true;
        }
    }
};


let resetBtn = document.querySelector("#resetBtn");
resetBtn.addEventListener("click", resetGame);

boxes.forEach((box) => {
box.addEventListener("click", () =>{
    if(turn){
        box.innerText = "O";
        box.style.color = "blue";
        turn = false;
    
    // else{
    //     box.innerText = "X";
    //     box.style.color = "red";
    //     turn = true;
    // }
    box.disabled = true;
    count++;
    let isWinner = checkWinner();
    if(count===9 && !isWinner){
        gameDraw();
    }
    else if (!isWinner) {
               
                setTimeout(computerMove, 500); 
            }
  }
})
})



let checkWinner = () =>{
let WinnerFound = false;
    for(let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
       
    if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){ 
            para.innerText = `THE WINNER IS ${pos1val} 🎉`;
            disableBoxes();
            gameOver();
            WinnerFound = true;
            return true;
           
        }
      }
    }
    return false;
}

let container = document.querySelector(".container")
const gameOver = () => {
let newVar = container.getAttribute("class");
container.setAttribute("class", "newContainer");
}

const newGame = () => {
let newVar = container.getAttribute("class");
container.setAttribute("class", "container");
}
