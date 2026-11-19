var Playerx = 50;
var Playery = 50;
var diameter = 55;


//establish arrays of enemys
var eX = 30;
var eY = 50;

var eXs = [];
var eYs = [];
var ediameters = [];
var eColors = [];

var eXSpeeds = [];
var eYSpeeds = [];

var exitW = 100;
var exitH = 100;
var exitX = 100;
var exitY = 100;

var MouseObjectX
var MouseObjectY

function setup() {
  createCanvas(800,600); 
  //get random speed when game starts
    for (var i = 0; i < 7; i++) {
        eXSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);
        eYSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);
        eXs[i] = getRandomNumber(500);
        eYs[i] = getRandomNumber(600);
        ediameters[i] = getRandomDiameter(150);
        eColors[i] = color(random(255), random(255), random(255));
    }
  
  // creates player
   createPlayer(60,50);

  //creates exit in right place
    generateExit();
}

function draw() {
background(16, 23, 65);

//creates walls
  border(10);

//sets up exit
  exitsign();

//draws character
  drawPlayer();

//allows player to move
  movePlayer();

//draws potential enemies + makes them move
   for (var i = 0; i < eXs.length; i++) {
        fill(eColors[i]);
        circle(eXs[i], eYs[i], ediameters[i]);
        eXSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);
        eYSpeeds[i] = Math.floor(Math.random() * (Math.floor(Math.random() * 5)) + 1);




        // move the enemy
        eXs[i] += eXSpeeds[i];
        eYs[i] += eYSpeeds[i];
        // check to see if the enemy has gone out of bounds
        if (eXs[i] > width) {
            eXs[i] = 0;
        }
        if (eXs[i] < 0) {
            eXs[i] = width;
        }
        if (eYs[i] > height) {
            eYs[i] = 0;
        }
        if (eYs[i] < 0) {
            eYs[i] = height;
        }
    }
  


 

//detects if player has passed borders
  winPlayer();

//draws object from mouseClicked
  drawmouseOB();
  }
  

function mouseClicked(){
  MouseObjectX = mouseX;
  MouseObjectY = mouseY;
}
function drawmouseOB(){
fill(55,255,0);
    circle(MouseObjectX, MouseObjectY, 100);
}

function generateExit() {
  exitX = width - exitW;  
  exitY = height - exitH;  
}
function border(thickness){
  fill(145,159,255);
    //top border
    rect(0, 0, width, thickness);
    // left border
    rect(0,0, thickness, height);
    // bottom border
    rect(0, height-thickness, width, thickness);
    // right upper border with exit carved out
    rect(width-thickness, 0, thickness, exitY); 
    rect(width - thickness, exitY + exitH, thickness, height-(exitY+exitH))
}
function exitsign(){
fill(145,159,255)
    rect(690,515,100,50)
fill(16,23,65);
    textSize(25);
    text("Exit -->", 700, 550);
}

function createPlayer(x,y){
  Playerx = x;
  Playery = y;
 
}
function drawPlayer(){
 fill(255,246,0);
 circle(Playerx,Playery,diameter);
}
function movePlayer(){
   //87 = w 83 = s 68 = d 65 = a
  
  if(keyIsDown(68))
  {
      Playerx+=3;
  }
  else
  {
    if(keyIsDown(65))
    {
      Playerx-=3;
    }
    else
    {
      if(keyIsDown(87))
      {
        Playery-=3;
      }
      else
      {
        if(keyIsDown(83))
        {
          Playery+=3;
        }
      }
    }
  }
  
  
  if ((keyIsDown(68)) && (keyIsDown(87)))
  {
    Playerx+=1.5;
    Playery-=1.5;
  }
  
  if ((keyIsDown(65)) && (keyIsDown(87)))
  {
    Playerx-=1.5;
    Playery-=1.5;
  }

  if ((keyIsDown(68)) && (keyIsDown(83)))
  {
    Playerx+=1.5;
    Playery+=1.5;
  }
  
  if ((keyIsDown(65)) && (keyIsDown(83)))
  {
    Playerx-=1.5;
    Playery+=1.5;
  }
}
function winPlayer(){
if (Playerx > width - 10 && Playery > height - 100) //sets message to appear when playerx and player y reach coordinates of exit
   {
    fill(255,246,0);
    textSize(60);
    text("You Win!", 260, 300);
   }
   else
   {
    fill(145,159,255);
    textSize(60);
    text("Reach the exit...", 180, 300);
   }
}
//genrates a random number to use for scaling
function getRandomNumber(number) {
    return Math.floor(Math.random() * number) + 10;
}

//(want) this function generates a random diameter with a minimum of 60
function getRandomDiameter(number){
  return Math.floor(Math.random() * number) + 60 //sets it from 10 - 150 to 60-150
}