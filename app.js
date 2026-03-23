let boxes=document.querySelectorAll(".box"); 
let msg = document.querySelector("#msg");
let newgame=document.querySelector("#new-game")
let turn0=true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],

];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("click me done");
        if(turn0){
            box.innerText="O";
            turn0=false
        }
        else{
            box.innerText="X";
            turn0=true;
        }
        checkewinner();
    });
});
const checkewinner=()=>{
    for(let pattern of winPatterns)
    {
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!="")
        {
            if(pos1val==pos2val && pos2val==pos3val && pos3val==pos1val)
            {
                if(pos1val=="O"){
                    msg.innerText = "Winner is 0";
                    disble();
                }
                else
                {
                    msg.innerText = "Winner is X";
                    disble()
                }
                
            }
        }
        return null;

    }
}
let reset=document.querySelector("#reset-btn");
function resetme(){
    boxes.forEach((box) => {
        msg.innerText="";
        box.innerText = "";
    });
    
}
function disble(){
    boxes.forEach((box) => {
        box.innerText = "";
    });
    
}

newgame.addEventListener("click",resetme);
reset.addEventListener("click",resetme);