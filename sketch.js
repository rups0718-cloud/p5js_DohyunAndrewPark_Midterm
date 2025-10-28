let t = 0; // time parameter for motion

// background lines variables
let centerX, centerY;
let lineLength = 0;  
let growthSpeed = 2; 
let maxLength = 200; 
let rotationAngle = 0; 
let brightnessControl = 100;
let phase = 0;

function setup() {
  createCanvas(800, 800);
  // centerX = width / 2;
  // centerY = height / 2;
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100);
}

function draw() {
  //background RGB for trail effect and switch back to HSB
  colorMode(RGB, 255);
  background(10, 10, 10, 10);
  colorMode(HSB, 360, 100, 100);

  // center everything and rotate
  translate(mouseX, mouseY);
  rotate(rotationAngle);

  // oscillating line pattern (only when mouse pressed)
  if (mouseIsPressed) {
    let oscillation = (sin(t) + 1) / 2;
    let dynamicLength = map(oscillation, 0, 1, 0, maxLength);
    drawRotatingLines(0, 0, 30, dynamicLength, brightnessControl);
  }

  // brightness animation
  if (lineLength < maxLength) {
    lineLength += growthSpeed;  
  }
  if (lineLength >= maxLength) {
    brightnessControl = map(cos(phase), -1, 1, 0, 100);
    phase += 2;
  }

  // draw orbit circles
  drawInfinityCircles(300, 200, t);

  // global motion
  rotationAngle += 0.4;
  t += 2;
}

//rotating lines
function drawRotatingLines(cx, cy, n, len, bc) {
  strokeWeight(1.5);
  for (let i = 0; i < n; i++) {
    let a = i * (360 / n);
    let hue = map(i, 0, n, 0, 360);
    stroke(hue, 50, bc);
    let x2 = 3 * cos(a) * len;
    let y2 = 10 * sin(a) * len;
    line(cx, cy, x2, y2);
  }
}

// gradient circles and connecting lines
function drawInfinityCircles(baseRadiusX, baseRadiusY, t) {
  // calculate mirrored paths (left/right)
  let baseX = baseRadiusX * sin(t);
  let baseY = baseRadiusY * sin(t) * cos(t);
  let baseX2 = -baseX;
  let baseY2 = -baseY;

  let dist1 = dist(0, 0, baseX, baseY);
  let dist2 = dist(0, 0, baseX2, baseY2);

  colorMode(RGB, 255);

  // draw 10 gradient circles + connecting lines
  for (let i = 0; i < 10; i++) {
    let offset = i * 20;

    // color variation
    let RShift = map(i, 0, 9, 150, 155);
    let GShift = map(i, 0, 9, 160, 200);
    let BShift = map(i, 0, 9, 70, 255);

    // transparency + size
    let alphaShift = map(i, 0, 9, 100, 10);
    let sizeShift = map(i, 0, 9, 30, 10);

    // left orbit
    let x = baseX + offset * cos(t + i);
    let y = baseY + offset * sin(t + i);
    let alpha1 = map(dist1, 0, 200, 0, alphaShift);
    let size1 = map(dist1, 0, 200, 0.1, sizeShift);

    fill(RShift, GShift, BShift, alpha1);
    // stroke(GShift, BShift, RShift);
    // strokeWeight(1);
    noStroke();
    circle(x, y, size1);

    // right orbit
    let xOpp = baseX2 - offset * cos(t + i);
    let yOpp = baseY2 - offset * sin(t + i);
    let alpha2 = map(dist2, 0, 200, 0, alphaShift);
    let size2 = map(dist2, 0, 200, 0.1, sizeShift);

    fill(RShift, GShift, BShift, alpha2);
    // stroke(GShift, BShift, RShift);
    // strokeWeight(1);
    noStroke();

    circle(xOpp, yOpp, size2);

    // line that connects circles
    stroke(GShift, GShift, BShift);
    strokeWeight(2);
    line(x, y, xOpp, yOpp);
  }
}
