// poisson points from worley noise and movers
// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

// let layers = [];
let numLayers = 3;
//for the movers
let bouncers = [];
let center, boundryRadius;

//placement
let rMin, rMax;
let density;
let bounds;
let featurePoints, cellSize;

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  center = createVector(width/2, height/2);
  boundryRadius = width * 0.45;

  poissonSetup();

  for(let i = 0; i < numLayers; i++){
    let rColor = color(random(255), random(255), random(255));
    let density = (x, y) => noise(x*0.005, y*0.005, i);
    pts = poisson(width, height, [rMin, rMax], "points", 30, density, bounds);
    for(let p of pts){
      let d = lerp(rMin, rMax, density(p.x, p.y)) * 0.6;
      bouncers.push(new Mover(p.x, p.y, d, rColor));
    }
    // layers.push({color: rColor, bouncers});
  }

  fill(0);
  noStroke();
}

function draw() {
  background(255);

  // circle(width/2, height/2, 0.9 * width);
  for(let b of bouncers){
    b.update();
  }

  for(let i = 0; i < bouncers.length; i++){
    for(let j = i + 1; j < bouncers.length; j++){
      bouncers[i].collide(bouncers[j]);
    }
  }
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


function poissonSetup(){
  rMin = 1 * (width/800);
  rMax = 50 * (width/800);

  featurePoints = setPoints(50);
  cellSize = sqrt(width * height / featurePoints.length);
  // density = (x, y) => {
  //   let minDist = Infinity;
  //   for (let p of featurePoints) {
  //     minDist = min(minDist, dist(x, y, p.x, p.y));
  //   }
  //   return constrain(minDist / (cellSize * 0.7), 0, 1);
  // };
  // density = (x, y) => noise(x*0.005, y*0.005);
  //moved density into the layers loop


  bounds = (x, y) => dist(x, y, center.x, center.y) < width * 0.4;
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

class Mover {
  constructor(sx, sy, d, c){
    this.loc = createVector(sx, sy);
    this.diameter = d;
    this.velocity = p5.Vector.random2D().mult(random(0.1, 0.2))
    this.mass = d * d; //remove pi since you can just compare the ratio.
    this.fill = c;
  }

  update(){
    this.move();
    this.bounce();
    this.draw();
  }

  draw(){
    fill(this.fill);
    circle(this.loc.x, this.loc.y, this.diameter);
  }

  move(){
    this.loc.add(this.velocity);
  }

  bounce(){
    let d = this.loc.dist(center);
    if(d > boundryRadius - this.diameter/2){
      let normal = p5.Vector.sub(this.loc, center).normalize();
      // v = v - 2(v·n)n
      let vn = this.velocity.dot(normal);
      this.velocity.sub(p5.Vector.mult(normal, 2 * vn));
      this.loc = p5.Vector.add(center, p5.Vector.mult(normal, boundryRadius - this.diameter / 2));
    }
  }

  collide(other){
    if(this.loc.dist(other.loc) < this.diameter/2 + other.diameter/2){
      let n = p5.Vector.sub(this.loc, other.loc).normalize();
      let v1 = this.velocity.dot(n);
      let v2 = other.velocity.dot(n);

      if(v1 - v2 <= 0){
        //v1' = ((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2)
        let v1Prime = ((this.mass - other.mass) * v1 + 2 * other.mass * v2) / (this.mass + other.mass);
        //v2' = ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2)
        let v2Prime = ((other.mass - this.mass) * v2 + 2 * this.mass * v1) / (this.mass + other.mass);
        this.velocity.add(p5.Vector.mult(n, v1Prime - v1));
        other.velocity.add(p5.Vector.mult(n, v2Prime - v2));
      }
    }
  }
}

