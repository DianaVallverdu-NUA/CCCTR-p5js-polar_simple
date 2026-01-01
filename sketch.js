let r = 0;
let angle = 0;

let angleBlocked = false;
let radiusBlocked = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  let div = createDiv();

  let angleBlock = createButton("block angle");
  let radiusBlock = createButton("block radius");

  angleBlock.mousePressed(() => {
    angleBlocked = !angleBlocked;
    if (angleBlocked) {
      angleBlock.html("unblock angle");
    } else {
      angleBlock.html("block angle");
    }
  });

  radiusBlock.mousePressed(() => {
    radiusBlocked = !radiusBlocked;
    if (radiusBlocked) {
      radiusBlock.html("unblock radius");
    } else {
      radiusBlock.html("block radius");
    }
  });

  div.child(angleBlock);
  div.child(radiusBlock);

  div.position(10, 10);

  angleMode(DEGREES);
}

function draw() {
  background(220);

  
  translate(width / 2, height / 2);
  
  push();
  stroke(125);
  drawingContext.setLineDash([5, 5]);
  line(0, - height / 2, 0, height / 2);
  line(- width / 2, 0, width / 2, 0);
  pop();
  
  strokeWeight(2);

  let x = r * cos(angle);
  let y = r * sin(angle);

  line(0, 0, x, y);
  circle(x, y, 10);

  textSize(20);
  text(`x: ${nf(x, 1, 2)}, y: ${nf(y, 1, 2)}`, -width / 2 + 10, height - height / 2 - 120);
  text(`radius: ${nf(r, 1, 2)}, angle: ${nf(angle, 1, 2)}`, -width / 2 + 10, height - height / 2 - 80);
}

function mouseDragged() {
  translate(width / 2, height / 2);
  // let newY = max(mouseY, 40);
  if (!radiusBlocked) r = dist(0, 0, mouseX - width / 2, mouseY - height / 2);
  if (!angleBlocked) angle = atan2(mouseY - height / 2, mouseX - width / 2);
  if(angle < 0) angle = 360 + angle;

  if(angle < 1 && angle > -1) angle = 0;
  if(angle < 91 && angle > 89) angle = 90;
  if(angle < 181 && angle > 179) angle = 180;
  if(angle < 271 && angle > 269) angle = 270;

}
