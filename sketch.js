let r = 0;
let angle = 0;

/**
 * Create canvas
 * Create block / unblock buttons for angle and radius
 * Set angle mode to DEGREES
 */
function setup() {
  createCanvas(windowWidth, windowHeight);

  createButtons();

  angleMode(DEGREES);
}

/**
 * Draw line & circle from center to (x,y) based on current radius and angle
 * Draw circle representing current radius
 * Display current x, y, radius and angle values
 */
function draw() {
  background(220);

  // set centre to middle of canvas
  translate(width / 2, height / 2);
  
  // draw dashed lines for x and y axis
  push();
  stroke(125);
  drawingContext.setLineDash([5, 5]);
  line(0, - height / 2, 0, height / 2);
  line(- width / 2, 0, width / 2, 0);
  pop();
  
  strokeWeight(2);

  // calculate x and y from current radius and angle
  let x = r * cos(angle);
  let y = r * sin(angle);

  // draw line and circle at (x,y)
  line(0, 0, x, y);
  circle(x, y, 10);

  // draw circle representing current radius
  push();
  noFill();
  circle(0, 0, 2 * r);
  pop();

  // display current x, y, radius and angle values
  textSize(20);
  text(`x: ${nf(x, 1, 2)}, y: ${nf(y, 1, 2)}`, -width / 2 + 10, height - height / 2 - 120);
  text(`radius: ${nf(r, 1, 2)}, angle: ${nf(angle, 1, 2)}`, -width / 2 + 10, height - height / 2 - 80);
}

/**
 * On mouse drag - if radius or angle are not blocked, update their values based on mouse position
 */
function mouseDragged() {

  // update radius and angle based on mouse position if not blocked
  if (!radiusBlocked) r = dist(0, 0, mouseX - width / 2, mouseY - height / 2);
  if (!angleBlocked) angle = atan2(mouseY - height / 2, mouseX - width / 2);
  
  // atan2 returns angle in range -180 to +180, convert to 0-360
  if(angle < 0) angle = 360 + angle;

  // snap angles to 0, 90, 180, 270 when close enough
  if(angle < 3 || angle > 357) angle = 0;
  if(angle < 93 && angle > 87) angle = 90;
  if(angle < 183 && angle > 177) angle = 180;
  if(angle < 273 && angle > 267) angle = 270;

  // snap radius to 0 when close enough
  if(r < 3) r = 0;

}
