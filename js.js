let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");
let newGame = document.querySelector("#newGame");
let msgContainer = document.querySelector(".msgContainer")
let msg= document.querySelector(".msg");
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]

];

let player0 = true;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(player0){
            box.innerHTML="X";
            player0=false;

        }else{
            box.innerHTML="O";
            player0= true;
        }
        box.disabled=true;

        checkWinner();
    })

   
});

const showWinner = (winner) =>{
    msg.innerText= "Congratulation winner is " + winner;
    msgContainer.classList.remove("hide");
}


const checkWinner= () =>{
    for(let pattern of winPatterns){
        let pos1= boxes[pattern[0]].innerText;
        let pos2= boxes[pattern[1]].innerText;
        let pos3= boxes[pattern[2]].innerText;

        if(pos1!= "" && pos2 != "" && pos3 != "") {
            if(pos1 === pos2 && pos2 === pos3 ){
                console.log("winner is " , pos1);
                showWinner(pos1);

               for ( let box of boxes){
                box.disabled=true;
               }
            }
        }
}
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        msgContainer.classList.add("hide")
    }
}



newGame.addEventListener("click",enableBoxes);
resetBtn.addEventListener("click", enableBoxes);