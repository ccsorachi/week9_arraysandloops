let x, y, d;
let numCircles = 10; 
let spacing;
let colorPalette = ['#55CAF2', '#B38450', '#F2A955', '#6B8F9D', '#736B62', '#5C5C5C', '#B3B3B3', '#F2F2F2', '#343434', '#8C8C8C'];

function setup() {
  createCanvas(600, 600);
  x = width / 2;
  y = height / 2;
  d = width; 
  spacing = d / numCircles; //each circle
}

function draw() {
  background(0);

  let currentDiameter = d; 
  let offSet = 0; 
  let offSetAmount = spacing;

  for (let i = 0; i < numCircles; i++) {
    fill(colorPalette[i % colorPalette.length]);
    ellipse(x + offSet, y, currentDiameter);
    currentDiameter -= spacing;
    offSet += offSetAmount;

    if (offSet > spacing || offSet < -spacing) {
      offSetAmount *= -1;
    }
  }
}
