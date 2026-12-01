// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');
let pts = [];
let rMin, rMax; 
let density = (x, y) => y / height;

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);
  rMin = 10 * (width/800);
  rMax = 100 * (width/800);
  reset();
  fill(0);
}

function draw() {
  background(255);
  for(let p of pts){
    let d = lerp(rMin, rMax, density(p.x, p.y)) * 0.8;
    circle(p.x, p.y, d, d);
  }

  if(frameCount % 60 == 0){
    reset();
  }
}

function reset() {
  pts = poisson(width, height, [rMin, rMax], "points", 30, density);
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

