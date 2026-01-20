const hole=document.getElementById("hole");
const obstacle=document.getElementById("obstacle");
const bird=document.getElementById("bird");
let score = 0;
 
//random hole//
hole.addEventListener("animationiteration" ,   ()=> {
    let rand= Math.random() * (550-150);
    hole.style.top=rand +"px";
    score++;
} )
//gravity//
setInterval(function(){
let birdTOp= parseInt(getComputedStyle(bird).getPropertyValue("top"));
if(!isJumping){
    bird.style.top= birdTOp + 2 + "px" ;
}
//game over//
let obstacleleft=parseInt(getComputedStyle(obstacle).getPropertyValue("left"));
let holeTop=parseInt(getComputedStyle(hole).getPropertyValue("top"));

if (birdTOp> 560 || (obstacleleft < 30 &&(birdTOp >holeTop + 150 || birdTOp < holeTop)))

    {
alert(`game over . your score is :${score}`)
bird.style.top=100+ "px";
obstacle.style.left= "100%";
hole.style.left= "100%";
score = 0;
    }
},10)

//jump//
let isJumping=false;


document.addEventListener("click",()=>{
isJumping=true;
let jumpTimer = 0;
let jumpInterval = setInterval(function(){
jumpTimer++;

let birdTOp= parseInt(getComputedStyle(bird).getPropertyValue("top"));

if(birdTOp>0 && jumpTimer <<15){
    bird.style.top= birdTOp - 3 + "px" ;

    if(jumpTimer > 20){
        clearInterval(jumpInterval);
        isJumping=false;
        jumpTimer = 0;  
    }
}
},10)
})