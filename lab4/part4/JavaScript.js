/*
Name: Nikshan Mesiyas David
File: Assignment_4_Bouncing_Balls_Evil_Circle
Date: Friday, December 04, 2026
Brief Discription: Assignment 4 - This is the JavaScript file for Assignment 4 Part 4. It contains the coding for fuctionality of the 
Bouncing Balls website.
*/

// set up canvas

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);

// function to generate random number

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

//code to update the ball count display
const para = document.querySelector("p");
let ballCount = 0;

// function to generate random RGB color value

function randomRGB() {
  return `rgb(${random(0, 255)},${random(0, 255)},${random(0, 255)})`;
}

//Defining the Shape class - x, y, velX, velY.
class Shape {
  constructor(x, y, velX, velY) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
  }
}

//adding the Ball class that extends the Shape class.
class Ball extends Shape {
  constructor(x, y, velX, velY, color, size) {
    super(x, y, velX, velY);
    this.color = color;
    this.size = size;
    this.exists = true;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  update() {
    if (this.x + this.size >= width) {
      this.velX = -Math.abs(this.velX);
    }

    if (this.x - this.size <= 0) {
      this.velX = Math.abs(this.velX);
    }

    if (this.y + this.size >= height) {
      this.velY = -Math.abs(this.velY);
    }

    if (this.y - this.size <= 0) {
      this.velY = Math.abs(this.velY);
    }

    this.x += this.velX;
    this.y += this.velY;
  }

  // adding the collisionDetect method to the Ball class.
  collisionDetect() {
    for (const ball of balls) {
      if (!(this === ball)&& ball.exists) {
        const dx = this.x - ball.x;
        const dy = this.y - ball.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.size + ball.size) {
          ball.color = this.color = randomRGB();
        }
      }
    }
  }
}

// Defining the EvilCircle class that extends the Shape class.
class EvilCircle extends Shape {
  constructor(x, y) {
    super(x, y, 20, 20);
    this.color = "rgb(255, 255, 255)";
    this.size = 10;

//Adding event listener to the EvilCircle class to handle keyboard input for movement.
    window.addEventListener("keydown", (e) => {
      switch (e.key) {
        case "a":
          this.x -= this.velX;
          break;
        case "d":
          this.x += this.velX;
          break;
        case "w":
          this.y -= this.velY;
          break;
        case "s":
          this.y += this.velY;
          break;
      }
    }); 
  }

  //Making the evilCircle - stroked outline, 3 lineWdith, strokeStyle.
  draw() {
    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.stroke();
  }

  // Adding the checkBounds method to the EvilCircle class to ensure it stays within the canvas boundaries.
  checkBounds() {
    if (this.x + this.size >= width) {
      this.x = width - this.size;
    }

    if (this.x - this.size <= 0) {
      this.x = this.size;
    }

    if (this.y + this.size >= height) {
      this.y = height - this.size;
    }  

    if (this.y - this.size <= 0) {
      this.y = this.size;
    }

    // Adding the collisionDetect method to the EvilCircle class to detect collisions with balls and remove them from the canvas.
    collisionDetect() {
      for (const ball of balls) {
        if (ball.exists) {
          const dx = this.x - ball.x;
          const dy = this.y - ball.y;
          const distance = Math.sqrt(dx * dx + dy * dy);    

            if (distance < this.size + ball.size) {
                ball.exists = false;

                // Decrementing the ball count and updating the display.
                ballCount--;
                para.textContent = `Ball Count: ${ballCount}`;
               }
             }                       
           }   
         }
      }


  draw() {
    ctx.beginPath();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 4;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.stroke();
  }
}

const balls = [];

while (balls.length < 25) {
  const size = random(10, 20);
  const ball = new Ball(
    // ball position always drawn at least one ball width
    // away from the edge of the canvas, to avoid drawing errors
    random(0 + size, width - size),
    random(0 + size, height - size),
    random(-7, 7),
    random(-7, 7),
    randomRGB(),
    size
  );

  balls.push(ball);

// Incrementing the ball count and updating the display.
  count++;
  para.textContent = `Ball Count: ${count}`;
}

// Creating an instance of the EvilCircle class and adding it to the canvas.
const evilCircle = new EvilCircle(
  random(0 + 10, width - 10),
  random(0 + 10, height - 10)
);

function loop() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(0, 0, width, height);

  for (const ball of balls) {
    if (ball.exists) {
      ball.draw();
      ball.update();
      ball.collisionDetect();
    }
  }

  // Drawing and updating the EvilCircle instance.
  evilCircle.draw();
  evilCircle.checkBounds();
  evilCircle.collisionDetect();

  requestAnimationFrame(loop);
}

loop();