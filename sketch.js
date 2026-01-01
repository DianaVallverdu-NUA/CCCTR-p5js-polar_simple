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

  strokeWeight(2);


  push();
  stroke(150);
  drawingContext.setLineDash([5,5]);
  line(0, 40, width, 40);
  pop();

  let x = r * cos(angle);
  let y = 40 + r * sin(angle);

  line(0, 40, x, y);
  circle(x, y, 10);

  textSize(20);
  text(`x: ${nf(x, 1, 2)}, y: ${nf(y - 40, 1, 2)}`, 10, height - 120);
  text(`radius: ${nf(r, 1, 2)}, angle: ${nf(angle, 1, 2)}`, 10, height - 80);
}

function mouseDragged() {
  let newY = max(mouseY, 40);
  if (!radiusBlocked) r = dist(0, 40, mouseX, newY);
  if (!angleBlocked) angle = atan2(newY - 40, mouseX);
}
