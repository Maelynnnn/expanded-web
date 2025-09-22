const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'Guest';

let choose_avt;
let choose;
let play;
// let playX;
let bx, by;
let speedbx, speedby;
let score= 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Bitcount Ink");
  gohai = loadImage("gohai.png");
  leon = loadImage("leon.png");
  marcela= loadImage("marcela.png");
  // playX = width / 2;

  choose = true;
  play = false;

  bx = width / 2;
  by = height / 5;
  speedbx = 8 + random(5);
  speedby = 12 + random(5);
}

function draw() {
  if(choose == true)
  {
    choosePage();
  } else if(play == true)
  {
    playPage();
  }
}

function choosePage(){
  background(220);
  textSize(20);
  text("Choose Your Avatar", width / 100, height / 30);

  textSize(50);
  imageMode(CENTER);
  text("Legendary", width / 2 - 500, height / 3);
  image(gohai, width / 2, height / 3, 400, 150);
  text("Gohai", width / 2 + 250, height / 3);

  text("Legendary", width / 2 - 500, height / 2);
  image(leon, width / 2, height / 2, 400, 150);
  text("Leon", width / 2 + 250, height / 2);

  text("Legendary", width / 2 - 500, 2* height / 3);
  image(marcela, width / 2, 2* height / 3, 400, 150);
  text("Marcela", width / 2 + 250, 2 * height / 3);

  textSize(20);
  text(`${id}`, mouseX, mouseY);
  // line(0, height / 4, width, height / 4);
  // line(0, height / 2.5, width, height / 2.5);
  // line(0, height / 1.7, width, height / 1.7);
  // line(0, height / 1.3, width, height / 1.3);
  // line(width / 4, 0, width / 4, height);
  // line(width / 1.3, 0, width / 1.3, height);
}

function mouseClicked() {
  if(mouseY > height / 4 && mouseY < height / 2.5
    && mouseX > width / 4 && mouseX < width / 1.3){
      choose_avt = gohai;
      play = true;
      choose = false;
    }

    if(mouseY > height / 2.5 && mouseY < height / 1.7
      && mouseX > width / 4 && mouseX < width / 1.3){
        choose_avt = leon;
        play = true;
        choose = false;
      }

    if (mouseY > height / 1.7 && mouseY < height / 1.3
      && mouseX > width / 4 && mouseX < width / 1.3){
        choose_avt = marcela;
        play = true;
        choose = false;
      }
}

function playPage(){
  background(220);
  image(choose_avt, mouseX, height * 7/8, 200, 75);
  ball();
  textSize(20);
  text("You save " + score + " students", width / 3, height / 20);
  window.score = score;
}

function ball(){
  noStroke();
  fill(255,0,0);
  circle(bx, by, 30);
  text("HELP!", bx+20, by);
  bx += speedbx;
  by += speedby;
  if(bx <= 0|| bx >= width){
    speedbx = -speedbx;
  }
  if((abs(by - height * 7/8)< 30 && abs(bx - mouseX)<100)){
    speedby = -speedby;
    score += 1
  }

  if(by <= 0){
    speedby = -speedby;
  }

  if(score < 10 && by > height *8/9){
    score = 0;
    bx = width / 2;
    by = height / 5;
    speedbx = 8 + random(5);
    speedby = 12 + random(5);
  }

}