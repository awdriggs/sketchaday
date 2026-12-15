// currentScript is only set while this file first runs, so grab it at load time
const SKETCH_NAME = document.currentScript.src.split('/').pop().replace('.js', '');

let bouncers = [];
let center, boundryRadius, numBouncers;

function setup() {
  createCanvas(800, 800);
  // createCanvas(windowWidth, windowHeight);

  center = createVector(width/2, height/2);
  boundryRadius = width * 0.45;
  let d = 26 * (width/800);

  numBouncers = 100;

  // test = new Mover(width/2, height/2, 10);
  for(let i = 0; i < numBouncers; i++){
    let p = p5.Vector.random2D().mult(sqrt(random()) * (boundryRadius - d/2));
    bouncers.push(new Mover(center.x + p.x, center.y + p.y, d));
  }

  fill(0);
}

function draw() {
  background(255);

  // circle(width/2, height/2, 0.9 * width);
  for(let b of bouncers){
    b.update();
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

class Mover {
  constructor(sx, sy, d){
    this.loc = createVector(sx, sy);
    this.diameter = d;
    this.velocity = p5.Vector.random2D().mult(random(0.5, 3))
  }

  update(){
    this.move();
    this.bounce();
    this.draw();
  }

  draw(){
    circle(this.loc.x, this.loc.y, this.diameter);
  }

  move(){
    this.loc.add(this.velocity);
  }

  bounce(){
    // 1. Detect: dist > R - r
    let d = this.loc.dist(center);
    if(d > boundryRadius - this.diameter/2){
      // 2. Normal: n = (loc - center).normalize()
      let normal = p5.Vector.sub(this.loc, center).normalize();
      // 3. Reflect: v = v - 2(v·n)n
      let vn = this.velocity.dot(normal);
      this.velocity.sub(p5.Vector.mult(normal, 2 * vn));
      // 4. Correct: loc = center + n(R - r)
      this.loc = p5.Vector.add(center, p5.Vector.mult(normal, boundryRadius - this.diameter / 2));
    }
  }

}

