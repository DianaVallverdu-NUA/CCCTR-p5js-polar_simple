let angleBlocked = false;
let radiusBlocked = false;

/**
 * Create block / unblock buttons for angle and radius
 * when either button is toggled, the respective value cannot be changed with mouse drag
 */
function createButtons() {
  // div to contain buttons
  let div = createDiv();

  let angleBlock = createButton("block angle");
  let radiusBlock = createButton("block radius");

  // on angle press - toggle angleBlocked boolean & change button text
  angleBlock.mousePressed(() => {
    angleBlocked = !angleBlocked;
    if (angleBlocked) {
      angleBlock.html("unblock angle");
    } else {
      angleBlock.html("block angle");
    }
  });

  // on radius press - toggle radiusBlocked boolean & change button text
  radiusBlock.mousePressed(() => {
    radiusBlocked = !radiusBlocked;
    if (radiusBlocked) {
      radiusBlock.html("unblock radius");
    } else {
      radiusBlock.html("block radius");
    }
  });

  // append buttons to div
  div.child(angleBlock);
  div.child(radiusBlock);

  // position div
  div.position(10, 10);
}
