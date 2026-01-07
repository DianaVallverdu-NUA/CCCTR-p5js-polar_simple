/**
 * Given a radius & angle, return x and y coordinates
 * @param {number} radius
 * @param {number} angle
 * @returns {Object} An object with x and y (cartesian coordinates)
 */
function polarToCartesian(radius, angle) {
  return {
    x: radius * cos(angle),
    y: radius * sin(angle),
  };
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
  strokeWeight(5);
  angleMode(DEGREES);
}

function draw() {
  translate(width / 2, height / 2);

  background(220);

  drawSpiral();
}

function drawCircle() {
  stroke(100, 200, 150);

  beginShape();

  let radius = 50;

  for (let angle = 0; angle < 250; angle++) {
    let pos = polarToCartesian(radius, angle);
    vertex(pos.x, pos.y);
  }
  endShape();
}

function drawSpiral() {
  stroke(200, 100, 150);

  beginShape();
  
  for (let angle = 0; angle < 720; angle++) {
    let radius = 100 * sin(angle / 2);
    let pos = polarToCartesian(radius, angle);
    vertex(pos.x, pos.y);
  }

  endShape();
}
