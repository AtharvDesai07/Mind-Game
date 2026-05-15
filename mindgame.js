let gameSeq=[];
let userSeq=[];

let btns=["red","yellow","green","blue","orange","pink"];

let started=false;
let level=0;

let h3=document.querySelector("h3");
//step 1
document.addEventListener("keypress",function(){
    if(!started)
    {
        console.log("Game is Started");
        started=true;
        levelup();
    }
});


//part of step 2
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300);
    
}

//step 2
function levelup(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;

    let randidx=Math.floor(Math.random()*6);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    console.log(gameSeq);
    btnflash(randbtn);
  

}

function checkans(idx){
   // let idx=level-1;
    if(userSeq[idx]=== gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            levelup();                          //level up function is called
        }
    }
        else{
            blink();                         //blink function is called
            h3.innerHTML=`<b>Game Over...!</b><br><div id="color"> Your Score was ${level}</div>Press any key to Restart the game`;
            restart();                         //restart function is called
        }
    }



//step 3
function clicked(){
    let btn=this;
    btnflash(btn);    //here is clicked function
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkans(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
  for(let btn of allbtns)
    {
        btn.addEventListener("click",clicked); //here clicked function is called
    }


//step 4 to restart game using restart(); function
function restart(){
    started=false;
    level=0;
    userSeq=[];
    gameSeq=[];

}

//step 5 blink the red color after loosing game
function blink(){
    document.body.style.backgroundColor="red"
    setTimeout(function(){
        document.body.style.backgroundColor="white";
    },200);
}


