// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');
let pts = [];
let rMin, rMax;
let density;
let bounds;
let hue;

function setup() {
  createCanvas(800, 800);

  fill(0);
  noStroke();
  // colorMode(HSB);
  rectMode(CENTER);

  rMin = 10 * (width/800);
  rMax = 50 * (width/800);

  featurePoints = setPoints(50);
  cellSize = sqrt(width * height / featurePoints.length);
  density = (x, y) => {
    let minDist = Infinity;
    for (let p of featurePoints) {
      minDist = min(minDist, dist(x, y, p.x, p.y));
    }
    return constrain(minDist / (cellSize * 0.7), 0, 1);
  };

  // a function that takes determines if a point is within bounds within the poisson function.
  bounds = (x, y) => {
    let boundingCircleRadius = width * 0.5 * 0.8;
    let cX = width/2;
    let cY = height/2;

    if(dist(x, y, cX, cY) < boundingCircleRadius){
      return true;
    } else {
      return false;
    }
  }

  reset();
}

function draw() {
  // background((hue + 180) % 360, 100, 100);
  background(255);
  for(let p of pts){
    let radius = density(p.x, p.y);
    let d = lerp(rMin, rMax, radius) * 0.8;
    // fill(hue, 100, lerp(20, 100, radius));
    // fill(hue, 100, 100);
    fill(0);
    circle(p.x, p.y, d);
    noFill();
    // stroke(0);
    // rect(p.x, p.y, d);
  }

  if(frameCount % 60 == 0){
    reset();
  }
}

function reset() {
  hue = random(360);
  pts = poisson(width, height, [rMin, rMax], "points", 30, density, bounds);
}

// function windowResized() {
//   resizeCanvas(windowWidth, windowHeight);
// }

function keyPressed(){
  if(key == "g"){
    saveGif(SKETCH_NAME, floor(random(3, 8)));
  } else if(key == "p"){
    saveCanvas(SKETCH_NAME, "jpg");
  }
}

function setPoints(numPoints){
  let pointsList = [];
  for(let i = 0; i < numPoints; i++){
    let x = random(0, width);
    let y = random(0, height);

    pointsList.push(createVector(x, y));
  }
  return pointsList;

}



