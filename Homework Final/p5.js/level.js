//pizza vars
var PizzaX = 0;
var PizzaY = 0;

//level vars
var level = 1;
var eaten = false;
var goal = {x: 1180, y: 400, w: 20, h: 190}

// lvl 1 enemy vars
var enemyXs1 = [400, 800];
var enemyYs1 = [100, 100];
var enemyDiameters1 = [100, 100];
var enemySpeeds1 = [5, 7];

//lvl 2 enemy vars
var enemyXs2 = [];
var enemyYs2 = [];
var enemyDiameters2 =[];
var enemySpeedsX2 = [];
var enemySpeedsY2 = [];
var enemyColors2 =[];

//lvl 3 enemy vars
var enemyXs3 = [300, 900];
var enemyYs3 = [10, 510];
var enemyWidth3 = 80;
var enemyHeight3 = 80;
var enemySpeeds3 = [0, 0];
var enemyPineFired = [false, false];

//lvl 4 vars
var restartButton;

function setup() {
  createCanvas(1200,600).parent("game");
  createPizza(30,30);
  setLevel(level);
  setupEnemy2();
  setupEnemy3();

  restartButton = createButton("Play Again?");
  restartButton.parent("game")
  restartButton.position(width/2 - 100, height/2 + 70);
  restartButton.style("background", "#ad80da");
  restartButton.style("color", "#2e005b");
  restartButton.style("border", "none");
   restartButton.size(200, 60);
  restartButton.style("font-size", "24px");
  restartButton.hide();
  restartButton.mousePressed(restartGame);
}

function draw() { //DRAW FUNCTION HERE <--
//create style
  noStroke();
  background(46,0,91);

//create pizza
  movePizza();
  drawPizza();

 // draw levels 
  if (level == 1){
    moveEnemy1();
    drawEnemy1();
  }
  if(level == 2){
    moveEnemy2();
    drawEnemy2();
  }
   if(level == 3){
    moveEnemy3();
    drawEnemy3();
  }

  if(level == 4){
    drawMan();
    hitMouth();
    
  }

//create walls
  drawBorders();
 
// reset levels at collisions
if (level == 1 && hitEnemy1()){
    createPizza(30, 30);
  }

if (level == 2 && hitEnemy2()){
    createPizza(30, 30);
  }

  if (level == 3 && hitEnemy3()){
    createPizza(30, 30);
    setupEnemy3();
  }

//count levels
  countLevel();

//eaten/beat lvl 4
  if(eaten){
    fill(173,128,218);
  textAlign(CENTER);
  textSize(50);
  text("You Win!", width/2, height/2);
  restartButton.show();
  }
}

//pizza functions

function createPizza(x,y){
    PizzaX = x;
    PizzaY = y;

}

function movePizza(){
    // s is for speed
  let sx = 0, sy = 0;
  if (keyIsDown(68)) sx += 1;
  if (keyIsDown(65)) sx -= 1;
  if (keyIsDown(83)) sy += 1;
  if (keyIsDown(87)) sy -= 1;

  if (sx !== 0 && sy !== 0) {
    sx *= 1.5;
    sy *= 1.5;
  }

  PizzaX += sx * 3;
  PizzaY += sy * 3;

PizzaX = constrain(PizzaX, 0, width - 100);
PizzaY = constrain(PizzaY, 0, height - 150);
}

function drawPizza(){
   
  push();
  translate(PizzaX, PizzaY);

  fill(131,74,53);
  rect(20,30,80,20);
  fill(254,209,103);
  triangle(25, 50, 95, 50, 60, 150);
  fill(185,46,51);
  ellipse(40,80,15,25);
  circle(75,70,20);
  circle(60,110,20);

  pop();
}

//enemy 1 functions

function drawEnemy1(){
  for( let i = 0; i < enemyXs1.length; i++){
    push();
    translate(enemyXs1[i], enemyYs1[i]);

    var dia1 = enemyDiameters1[i] / 2;
  //pepperoni
  fill(185,46,51);
    circle(0, 0, enemyDiameters1[i]);

  //details
  fill(253,130,134);
    circle(-dia1 * 0.5, -dia1 * 0.3, dia1 * 0.45);
    circle(dia1 * 0.45, -dia1 * 0.45, dia1 * 0.4);
    circle(dia1 * 0.1, dia1 * 0.5, dia1 * 0.38);

    var dia2 = enemyDiameters1[i] / 4;
  fill(119,38,39);
    circle( dia2 * 0.55,  dia2 * 0.05, dia2 * 0.3);  
    circle(-dia2 * 0.4,   dia2 * 0.45, dia2 * 0.28);  
    circle( dia2 * 0.05, -dia2 * 0.6,  dia2 * 0.26);
    pop();
    
  }
}
function moveEnemy1(){
  for (let i = 0; i < enemyXs1.length; i++){
    enemyYs1[i] += enemySpeeds1[i];

    if (enemyYs1[i] - enemyDiameters1[i]/2 < 10){
      enemyYs1[i] = 10 + enemyDiameters1[i]/2;
      enemySpeeds1[i] *= -1;
    }
    if (enemyYs1[i] + enemyDiameters1[i]/2 > 590){
      enemyYs1[i] = 590 - enemyDiameters1[i]/2;
      enemySpeeds1[i] *= -1;
    }
  }
}

//enemy 2 functions

function setupEnemy2(){
 for(let i = 0; i < 8; i++){

    enemyXs2[i] = random(20, width - 20);
    enemyYs2[i] = random(20, height - 20);
    enemyDiameters2[i] = random(20, 50);
    enemySpeedsX2[i] = random(1, 4);
    enemySpeedsY2[i] = random(1, 4);
    let depth = random(-30,30);
    enemyColors2[i] = color(205 + depth,160 + depth,110 + depth);
  }
}
function drawEnemy2 (){
  
  for (let i = 0; i < enemyXs2.length; i++){
    fill(enemyColors2[i]);
    circle(enemyXs2[i], enemyYs2[i], enemyDiameters2[i]);
  }
}

function moveEnemy2(){
  for(let i = 0; i < enemyXs2.length; i++){

    enemyXs2[i] += enemySpeedsX2[i];
    enemyYs2[i] += enemySpeedsY2[i];

    if (enemyXs2[i] > width - 10) enemyXs2[i] = 10;
    if (enemyXs2[i] < 10)         enemyXs2[i] = width - 10;
    if (enemyYs2[i] > height - 10) enemyYs2[i] = 10;
    if (enemyYs2[i] < 10)          enemyYs2[i] = height - 10;
  }
}

//enemy 3 functions
function setupEnemy3(){
  enemyXs3 = [300, 900];
  enemyYs3 = [10, 510];
  enemySpeeds3 = [0, 0];
  enemyPineFired = [false, false];
}

function drawEnemy3(){
  for (let i = 0; i < enemyXs3.length; i++){
    push();

    translate(enemyXs3[i], enemyYs3[i]);
    
    fill(255, 226, 131);
    stroke(230, 180, 60);
    strokeWeight(6);
    
  
    if (i === 0){
      triangle(0, 0, enemyWidth3, 0, enemyWidth3 / 2, enemyHeight3);
    } 

    else{
      triangle(0, enemyHeight3, enemyWidth3, enemyHeight3, enemyWidth3 / 2, 0);
    }

    noStroke();
    
    pop();
  }
}

function moveEnemy3(){
 for(let i = 0; i < enemyXs3.length; i++){
  if(!enemyPineFired[i] && PizzaX + 100 > enemyXs3[i] && PizzaX + 30 < enemyXs3[i] + enemyWidth3){
    enemyPineFired[i] = true; 
    enemySpeeds3[i] = (i === 0) ? 8 : -8;
  }

  if (enemyPineFired[i]){
    enemyYs3[i] += enemySpeeds3[i];
  }
 }
}

//enemy 4 - end functions
function drawMan(){
  //head
   fill(255, 208, 188);
   ellipse(1100,200, 250 ,300);
   circle(970,200, 75);
   
   //eye
   stroke(125, 123, 53);
   strokeWeight(4);
   fill(217, 215, 147);
   ellipse(1030,170, 25, 50);

   //eyebrow
   stroke(22,0,8);
   strokeWeight(8);
   line(1025, 130, 1050, 110);
   noStroke();

   // mouth
   fill(185,46,51);
   ellipse(1020, 300, 100, 70);
   
   //tongue
   fill(255,133,137);
   ellipse(1025,320, 50, 30);
   
   //body
   fill(55, 76, 129);
   rect(1000,380,350,400);
   stroke(14,33,77);
   strokeWeight(6);
   rect(1070,390,70,400);
   noStroke();
}

function restartGame(){
  level = 1;
  eaten = false;

  enemyYs1 = [100, 100];
  enemySpeeds1 = [5, 7];

  setupEnemy2();
  setupEnemy3();
  setLevel(1);
  restartButton.hide();
}


//wall functions

function drawBorders(){
  fill(173,128,218);
    rect(0,0,10,600);
    rect(0,0,1200,10);
    rect(0,590,1200,10);
    rect(1190,0,10,400);
}

//set levels - l parameter is for level - abrv lvl = level
function setLevel(l){
  if(l == 1) lvl1();
  else if(l == 2) lvl2();
    else if(l == 3) lvl3();
      else if(l == 4) lvl4();
 
}

//countlevels
function countLevel(){
  if (ReachedExit()){
    if (level < 4 && ReachedExit()){
      level++;
      setLevel(level);
  }
}
}

//level contents 
function lvl1(){
  createPizza(30,30);
  
}

function lvl2(){
  createPizza(30,30);
  
}

function lvl3(){
  createPizza(30,30);
  setupEnemy3();
}

function lvl4(){
  createPizza(30,30);
}

//level collsions
function hitEnemy1(){
  for( let i = 0; i < enemyXs1.length; i++){
    
    let closestX = constrain(enemyXs1[i], PizzaX + 20, PizzaX + 100);
    let closestY = constrain(enemyYs1[i], PizzaY + 30, PizzaY + 150);

    let dx = enemyXs1[i] - closestX;
    let dy = enemyYs1[i] - closestY;
    let dist = sqrt(dx*dx + dy*dy);

    if (dist < enemyDiameters1[i]/2){
      return true;
    }
  }
  return false;
}

function hitEnemy2(){
  for( let i = 0; i < enemyXs2.length; i++){
    
    let closestX = constrain(enemyXs2[i], PizzaX + 20, PizzaX + 100);
    let closestY = constrain(enemyYs2[i], PizzaY + 30, PizzaY + 150);

    let dx = enemyXs2[i] - closestX;
    let dy = enemyYs2[i] - closestY;
    let dist = sqrt(dx*dx + dy*dy);

    if (dist < enemyDiameters2[i]/2){
      return true;
    }
  }
  return false;
}

function hitEnemy3(){
   for (let i = 0; i < enemyXs3.length; i++){
   
    if(PizzaX + 100 > enemyXs3[i] && 
      PizzaX + 20 < enemyXs3[i] + enemyWidth3 && 
      PizzaY + 150 > enemyYs3[i] && 
      PizzaY + 30 < enemyYs3[i] + enemyHeight3){
      
      return true;
    }
   }
   return false;
}

function hitMouth(){
  let closestX = constrain(1020, PizzaX + 20, PizzaX + 100);
  let closestY = constrain(300, PizzaY + 30, PizzaY + 150);

  let dx = (closestX - 1020) / 50; 
  let dy = (closestY - 300) / 35;

  if(dx * dx + dy * dy < 1){
    eaten = true;
  }
}


//checks/other

function ReachedExit(){ // checks if pizza has reached exit/resets location
 return (PizzaX + 100 > goal.x &&
          PizzaX + 20  < goal.x + goal.w &&
          PizzaY + 150 > goal.y &&
          PizzaY + 30  < goal.y + goal.h);
}
