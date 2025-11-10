let gameSeq = [];
let userSeq = [];
let highScore = [];
let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game is started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn){
   btn.classList.add("gameflash");
   setTimeout (function(){
        btn.classList.remove("gameflash");
   },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },250);
}

let h2 = document.querySelector("#h2");
function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randInx = Math.floor(Math.random()*3);
    let randColor = btns[randInx];
    // console.log(`index ${randInx}`);
    // console.log(`color ${randColor}`);
    gameSeq.push(randColor);
    console.log("game seq = ",gameSeq);
    let randBtn = document.querySelector(`.${btns[randInx]}`)
    gameFlash(randBtn);
}

function checkAns(idx){

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp,750);
        }
    }else{
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b><br/> Press Key To Start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },250);
        hScore();
        reset();
    }
}

function btnPress(){
    let btn = this;
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    // console.log("uer sqe =",userSeq);
    userFlash(btn);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function hScore(){
    highScore.push(level);
    let hScore = Math.max(...highScore);
    document.querySelector("#highScore").innerText = `Your High Score is ${hScore}`;
}

function reset(){
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}