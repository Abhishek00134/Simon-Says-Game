let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let highScore = 0;

let h3 = document.querySelector('h3');
let h2 = document.querySelector('h2');
let sel = ['yellow','red','purple','green'];
document.addEventListener("keypress",function(){
   if(started == false){
        started = true;
        levelUp();
   }
})


function levelUp(){
    userSeq=[];
    level++;
    if(highScore<=level){
        highScore = level-1;
    }
    h3.innerText = `Level ${level}`;
    // random btn choose
    let randIdx = Math.floor(Math.random()*3);
    let randColor = sel[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameflash(randBtn);
    gameSeq.push(randColor);
    user();
}

function checkAns(idx){
    if(gameSeq[idx] == userSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML = `HighScore : <b>${highScore}</b>`;
        h3.innerHTML = `Game Over! your score was <b>${level-1}</b>. <br>press any key to start again.`
        reset();
        
    }
}

function btnPress(){
    let btn = this;
    userflash(btn)
    let userColor = btn.getAttribute('id');
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

function gameflash(btn){
    btn.classList.add('flash');
    setTimeout(function(){btn.classList.remove('flash')},250);
}

function userflash(btn){
    btn.classList.add('userflash');
    setTimeout(function(){btn.classList.remove('userflash')},250);
}
function user(){
let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
}

function reset(){
    started = false;
    level = 0;
    gameSeq= [];
    userSeq = [];
}