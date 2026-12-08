/*
Name: Nikshan Mesiyas David
File: Assignment_4_Bouncing_Balls
Date: Friday, December 04, 2026
Brief Discription: Assignment 4 - This is the JavaScript file for Assignment 4 Part 3. It contains the coding for fuctionality of the 
Bouncing Balls website.
*/

// setup canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

// function to generate random number
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// function to generate random color
function randomRGB() {
  return `rgb(${random(0, 255)},${random(0, 255)},${random(0, 255)})`;
}

// Code to create Ball class - position, velocity, color, and size of the balls.
class Ball {
    constructor(x, y, velX, velY, color, size) {
        this.x = x;
        this.y = y;
        this.velX = velX;
        this.velY = velY;
        this.color = color;
        this.size = size;
    } 


// Code to make the balls appear on the canvas.
  draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
        ctx.fill();
    }



//Code to update the position of the balls and make them bounce off the edges of the canvas.
  update() {
    if ((this.x + this.size) >= width) {
        this.velX = -(this.velX);
    }

    if ((this.x - this.size) <= 0) {
        this.velX = -(this.velX);
    }   

    if ((this.y + this.size) >= height) {
        this.velY = -(this.velY);
    }   

    if ((this.y - this.size) <= 0) {
        this.velY = -(this.velY);
    }   

    this.x += this.velX;
    this.y += this.velY;
   } 


//Code to detect collision between balls and change their color when they collide.
collisionDetect() {
    for (const ball of balls) {
        if (!(this === ball)) {
            const dx = this.x - ball.x;
            const dy = this.y - ball.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.size + ball.size) {
                this.color = randomRGB();
                ball.color = randomRGB();
            }
        }
    }
}
}
//Code to add multiple balls to the canvas.
const balls = [];

// Code to create 25 balls with random properties and add them to the balls array.  
while (balls.length < 25) {
    const size = random(10, 20);
    const ball = new Ball(
        random(0 + size, width - size),
        random(0 + size, height - size),
        random(-7, 7),
        random(-7, 7),
        randomRGB(),
        size
    );
    balls.push(ball);
}   

// Code to create the animation loop that clears the canvas, draws and updates each ball
function loop() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fillRect(0, 0, width, height);

    for (const ball of balls) {
        ball.draw();
        ball.update();
        ball.collisionDetect();
    }

    requestAnimationFrame(loop);
}

// Start the animation loop
loop();
