//board
let board;
let boardWidth = 360;
let boardHeight = 576;
let context;

//doodler
let doodlerWidth=46;
let doodlerHeight=46;
let doodlerX = boardWidth/2 - doodlerWidth/2;
let doodlerY = boardHeight*7/8 - doodlerHeight;
let doodlerrightImg;
let doodlerleftImg;

let doodler = {
    img : null,
    x : doodlerX,
    y : doodlerY,
    width : doodlerWidth,
    height : doodlerHeight
}

//physics
let velocityX = 0;
let velocityY = 0;//doodler jump speed
let initialvelocityY = -8;//starting velocity Y
let gravity = 0.4;

//platforms
let platformArray = [];
let platformWidth = 60;
let platformHeight = 18;
let platformImg;

let score = 0;
let maxscore = 0;
let gameover = false;

window.onload = function() {
  board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d");

    //draw doodler
//context.fillStyle="green";
//context.fillRect(doodler.x, doodler.y, doodler.width, doodler.height);

//load images
doodlerrightImg = new Image();
doodlerrightImg.src = "./doodler-right.png";
doodler.img = doodlerrightImg;
doodlerrightImg.onload = function(){
    context.drawImage(doodler.img,doodler.x,doodler.y,doodler.width,doodler.height);
}

doodlerleftImg = new Image();
doodlerleftImg.src = "./doodler-left.png";

platformImg = new Image();
platformImg.src = "./platform.png";

velocityY = initialvelocityY;
placeplatforms();
requestAnimationFrame(update);
document.addEventListener("keydown", moveDoodler);
}

function update() 
{
    requestAnimationFrame(update);
    if(gameover){
        return;
    }
    context.clearRect(0, 0, board.width, board.height);
   
    //doodler
doodler.x += velocityX;
if(doodler.x>boardWidth){
    doodler.x = 0;
}
    else if(doodler.x + doodler.width < 0){
        doodler.x = boardWidth;
     }

     doodler.y += velocityY;
     velocityY += gravity;
     if (doodler.y > boardHeight) {
        gameover = true;
    }
    context.drawImage(doodler.img,doodler.x,doodler.y,doodler.width,doodler.height);

    //platforms
    for(let i = 0; i < platformArray.length; i++){
        let platform = platformArray[i];
  if(velocityY < 0 && doodler.y < boardHeight*3/4){
platform.y -= initialvelocityY;//slide down the platform
    }
        if(detectCollision(doodler, platform) && velocityY >= 0){
            velocityY = initialvelocityY;
        }//jump
        context.drawImage(platform.img, platform.x, platform.y, platform.width, platform.height);
    }

//clear platforms and add new platforms
while(platformArray.length > 0 && platformArray[0].y >= boardHeight){
    platformArray.shift();
    newplatform();
}

//score
updatescore();
context.fillstyle = "black";
context.font = "16px sans-serif";
context.fillText(score,5,20);

if(gameover){
    context.fillText("Game Over: press 'space' to restart",boardWidth/7, boardHeight*7/8);
}
}

function moveDoodler(e) {
    if(e.code == "ArrowRight" || e.code == "KeyD") {//move right
        velocityX = 4;
        doodler.img = doodlerrightImg;
    }
    else if(e.code == "ArrowLeft" || e.code == "KeyA") {//move left
        velocityX = -4;
        doodler.img = doodlerleftImg;
    }
    else if(e.code == "Space" && gameover) {
        //reset 
        doodler = {
            gameimg : doodlerrightImg,
            x : doodlerX,
            y : doodlerY,
            width : doodlerWidth,
            height : doodlerHeight
        }

        velocityX = 0;
        velocityY = initialvelocityY;
        maxscore = 0;
        gameover = false;
        score = 0;
        placeplatforms();
    }
}

function placeplatforms() {
    platformArray = [];

    //starting platforms
    let platform = {
        img : platformImg,
        x : boardWidth/2,
        y : boardHeight - 50,
        width : platformWidth,
        height : platformHeight
    }
    
    platformArray.push(platform);

//platform = {
       //img : platformImg,
       // x : boardWidth/2,
      //  y : boardHeight - 150,
      //  width : platformWidth,
      //  height : platformHeight
 // }
  // platformArray.push(platform);

  for(let i = 0; i < 6; i++){
    let randomX = Math.floor(Math.random() * boardWidth * 3/4);//(0-1)*boardWidth*3/4;
     let platform = {
        img : platformImg,
        x : randomX,
        y : boardHeight -75*i - 150,
        width : platformWidth,
        height : platformHeight
    }

    platformArray.push(platform);
}
}

function newplatform() { 
     let randomX = Math.floor(Math.random() * boardWidth * 3/4);//(0-1)*boardWidth*3/4;
     let platform = {
        img : platformImg,
        x : randomX,
        y : -platformHeight,
        width : platformWidth,
        height : platformHeight
    }
    platformArray.push(platform);
}

function detectCollision(a,b){
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function updatescore(){
    let points = Math.floor(50*Math.random());//(0-1)*50--->(0-50)
    if(velocityY < 0){
maxscore += points;
if(maxscore > score){
    score = maxscore;
}
    }
    else if(velocityY >= 0){
        maxscore -= points;
    }
}