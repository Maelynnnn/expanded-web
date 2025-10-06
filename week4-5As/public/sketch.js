// Expanded Web
// NYUSH F25 - gohai

let socket;
let pointers = {};
let dragX = 0
let dragY = 0;
let curX, curY;
let adj = ["Silent", "Blue", "Red", "Hidden", "Shiny", "Lonely", "Bright", "Shadow", "Floating", "Wild", "Gentle", 
  "Brave", "Fading", "Rising", "Fallen", "Quiet", "Noisy", "Broken", "Secret", "Crystal", "Burning", 
"Frozen", "Endless", "Tiny", "Giant", "Soft", "Sharp", "Distant", "Close", "Empty", "Full"];
let noun = ["Tiger", "Elephant", "Cheetah", "Panda", "Eagle", "Shark", "Wolf", "Fox", "Hawk", "Lion", "Dragon", "Fox", 
  "River", "Cloud", "Star", "Leaf", "Echo", "Moon", "Stone", "Flame", "Bird", "Sky", "Storm", "Wave", "Field", "Rain", "Wind"];
let visitorID = "";
let startx1, starty1, startx2, starty2;
let ownColor;
let cornerx, cornery;

function setup() {
  createCanvas(windowWidth, windowHeight);
  visitorID = adj[Math.floor(Math.random() * adj.length)] + " " + noun[Math.floor(Math.random() * noun.length)];

  // this automatically connects to a Socket.IO (WebSocket)
  // server on the same host that serves this website
  // we could also connect to a different URL if we wanted
  socket = io();

  // here, we can register functions to be called when
  // certain events occur

  socket.on('mousemove', function(data) {
    // called when a "mousemove" message is received
    console.log('received', data);
    // add to our object
    pointers[data.id] = data;
    pointers[data.id].lastSeen = millis();
  });
  startx1 = random(10, width - 10);
  startx2 = -5;
  starty1 = -5;
  starty2 = random(10, height - 10);
  cornerx = 0;
  cornery = 0;
  ownColor = { 
  r: Math.floor(random(255)),
  g: Math.floor(random(255)),
  b: Math.floor(random(255)),
  a: Math.floor(random(100, 255)),
};
}

function draw() {
  background(0);
  strokeWeight(0);
  textSize(32);
  fill(100);
  text("Touch The Edge", width / 2 - 100, height-30);

  let sumPointerX = mouseX;
  let sumPointerY = mouseY;
  let numPointers = 1;

  // draw all the pointers
  // for..in loops over all properties of an object
  for (let id in pointers) {
    // get rid of entries that are too old
    // the user might have closed the website
    if (millis() - pointers[id].lastSeen > 3000) {
      delete pointers[id];
    } else {
      fill(255);
      beginShape();
      vertex(pointers[id].x, pointers[id].y);
      vertex(pointers[id].x, pointers[id].y+16);
      vertex(pointers[id].x+4, pointers[id].y+12);
      vertex(pointers[id].x+10, pointers[id].y+12);
      endShape(CLOSE);
      textSize(12);
      strokeWeight(0);
      text(pointers[id].nickname, pointers[id].x, pointers[id].y + 30);
      //text(pointers[id].ip, pointers[id].x, pointers[id].y + 30);
      // for our average calculation
      sumPointerX += pointers[id].x;
      sumPointerY += pointers[id].y;
      numPointers++;

      const col = pointers[id].color;
      strokeWeight(5);
      stroke(col.r, col.g, col.b, col.a);
      beginShape();
      fill(col.r, col.g, col.b, col.a);
      vertex(pointers[id].x1,pointers[id].y1);
      vertex(pointers[id].x, pointers[id].y);
      vertex(pointers[id].x2, pointers[id].y2);
      vertex(pointers[id].cx, pointers[id].cy);
      endShape();
        
    }
  }

  if(mouseX < 2){
    starty2 = mouseY;
    startx2 = -5;
    cornerx = 0;
  }
  if(mouseX > width - 3){
    starty2 = mouseY;
    startx2 = width + 5;
    cornerx = width;
  }
  if(mouseY < 2){
    startx1 = mouseX;
    starty1 = -5;
    cornery = 0;
  }
  if(mouseY > height - 3){
    startx1 = mouseX;
    starty1 = height + 5;
    cornery = height;
  }


  // let avgPointerX = sumPointerX / numPointers;
  // let avgPointerY = sumPointerY / numPointers;
  // noFill();
  // circle(avgPointerX, avgPointerY, 50);

  // draw eye that follows the average pointer position
  // fill(255);
  // stroke(255);
  // strokeWeight(5);
  // circle(width/2, height/2, 100);
  // fill(0);
  // noStroke();
  // let pupilX = map(avgPointerX, 0, width, width/2 - 20, width/2 + 20);
  // let pupilY = map(avgPointerY, 0, height, height/2 - 20, height/2 + 20);
  // circle(pupilX, pupilY, 50);

  // fill(255, 0, 0, 100);
  // circle(width / 2 + dragX, height / 2 + dragY, 300);
  // curX = width / 2 + dragX;
  // curY = height / 2 + dragY;
  
}

function mouseMoved() {
  // this sends a 'mousemove' message with the current
  // mouse coordinates to the server (instead of mousemove
  // we could use a different name just as well)

  let data = {
    x: mouseX ,
    y: mouseY,
    id: socket.id,  // send our id for others to keep the data apart
    x1 : startx1,
    y1 : starty1,
    x2 : startx2,
    y2 : starty2,
    cx : cornerx,
    cy : cornery,
    color : ownColor,
    nickname : visitorID
  }
  socket.emit('mousemove', data);

  pointers[data.id] = data;
  pointers[data.id].lastSeen = millis();
}
