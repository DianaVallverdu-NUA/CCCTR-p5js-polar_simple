function polarToCartesioan(radius, theta) {
  return {
    x: radius * cos(theta),
    y: radius * sin(theta)
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
}

function draw() {

  translate(width / 2, height / 2);

  background(220);

  beginShape();

  let radius = 50;

  for(let angle = 0; angle < 250; angle++) {
    let pos = polarToCartesioan(radius, angle);
    vertex(pos.x, pos.y);
  }
  endShape();
}