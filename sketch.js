

function program() {
    
    title("TBFCS Workspace");
    size(600, 600);
    
    // All code goes here
	// All code goes here
/**
*
* Menu
* 	Graphic
* 	Buttons
* 	Character Design (shared with game)
* How
* 	Buttons
* 	How graphic
* 	Instructions
* Game
*   Graphics
* 		Assets
* 			Tanks
* 				Player Tanks
* 				Enemy Tanks
* 			Base
* 				Design
* 				Integration with Background?
* 			Bullets/Weapons
* 				Bullets	
* 				Arrows
* 				Guns (or part of tanks?)	
* 		Backgrounds
* 			Terrian
* 			Paths
* 			Rivers
* 			Base (perhaps asset, listed there too)
*   Game Dev
*		Player Class
* 		Enemy Class
* 		Enviorment Parent Class (perhaps abstract)
* 
* 
* 
* 
*/

// setup
noStroke();
textAlign(CENTER, CENTER);
textFont(createFont("calibri"));
var clicked = false;
var scene = "load";
var currLvl = 0;
var highScore = 0;
let input = [];

// make class later
let playerTanks = [];

mouseClicked = function() {
	clicked = true;
}

const img = {
    "tank1": function() {
        background(0, 0);
        fill(100, 40, 40);
        rect(10, 0, 40, 40);
        fill(0);
        rect(0, 15, 10, 10);
        return get(0, 0, 100, 100);
    },
    "tank2": function() {
        background(0, 0);
        fill(40, 100, 40);
        rect(10, 0, 40, 40);
        fill(0);
        rect(0, 15, 10, 10);
        return get(0, 0, 100, 100);
    },
    "tank3": function() {
        background(0, 0);
        fill(40, 40, 100);
        rect(10, 0, 40, 40);
        fill(0);
        rect(0, 15, 10, 10);
        return get(0, 0, 100, 100);
    },
    "cannon": function() {
        background(0, 0);
        fill(0);
        ellipse(15, 15, 15, 15);
        rect(15, 7.5, 30, 15);
        ellipse(45, 15, 15, 15);
        return get(0, 0, 100, 100);
    }
}


/* @Description: global rectangle to recentagle collisions
* @param {integer} rect1 - the first rectangle of the collision
* @param {integer} rect2 - the second rectange of the collision
*/
function rectToRectCollide(rect1, rect2) {
    return rect1.x < rect2.x + rect2.w && 
            rect1.x > rect2.x - rect1.w &&
            rect1.y < rect2.y + rect2.h && 
            rect1.y > rect2.y - rect1.h;

}
function mouseToRectCollide(mouseX, mouseY, rect) {
    return mouseX > rect.x && mouseX < rect.x + rect.w &&
           mouseY > rect.y && mouseY < rect.y + rect.h;
}

class Game {
    constructor(map, difficulty) {
        this.money = 0;
        this.wave = 0;
        this.map = map;
        this.difficulty = difficulty;
        this.waveActive = false;
    }
}

class Bullet {
    constructor(x, y, w, h, damage, velocity) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.damage = damage;
        this.velocity = velocity;
    }
    display() {
        fill(205);
        ellipse(this.x, this.y, this.w, this.h);
    }
}
class Arrow extends Bullet {
    constructor(x, y, w, h, damage, velocity) {
        super(x, y, w, h, damage, velocity);
    }
    display() {
        fill(150, 60, 60);
        rect(this.x + this.w, this.y + this.h / 2 + this.h / 16, this.w * 5, this.h / 8);
        fill(200);
        triangle(this.x, this.y + this.h / 2, this.x + this.w, this.y, this.x + this.w, this.y + this.h);
    }
}
class Cannonball extends Bullet {
    constructor(x, y, w, h, damage, velocity, direction) {
        super(x, y, w, h, damage, velocity);
        this.z = 7; // I actually need to check the height oh dear LOL. Units in feet.
        this.initalYVelocity = 700; // might make this a parameter later, let's just do real physics for cannons lol
        this.gravityAcceleration = 32; // ft/s constant
        this.direction = /*direction ?? */ "left";
        this.t = 0;
        this.theta = 45;
        this.smokeParticles = this.createSmokeParticles();
        this.explosionParticles = [];
    }
    createSmokeParticles() {
        let toReturn = [];
        for (let i = 0; i < 12; i++) {
            toReturn.push(new Particle(this.x, this.y, random(5, 12), random(0.4, 1.4),
                {
                    red: random(230, 255),
                    green: random(200, 255), 
                    blue: random(210, 255),
                },
                300));
        }
        return toReturn;
    }
    createExplosionParticles() {
        // this creates them at the currentX and Y, where I need them to be created at, rather than the initial x and Y
        this.explosionParticles.push(new Particle(this.x, this.y, 2, 3,
            {
                red: 240,
                green: 35, 
                blue: 30,
            },
            300));
        this.explosionParticles.push(new Particle(this.x, this.y, 2, 2,
            {
                red: 240,
                green: 23, 
                blue: 23,
            },
            300));
        
        // me realizing a for loop is the way to go here
        for (let i = 0; i < 13; i++) {
            this.explosionParticles.push(new Particle(this.x, this.y, random(5, 12), random(0.5, 1.5),
                {
                    red: 0,
                    green: 0, 
                    blue: 0,
                },
                random(200, 400)));
        }
        this.explosionParticles.push(new Particle(this.x, this.y, 2, 2,
            {
                red: 122,
                green: 125, 
                blue: 145,
            },
            300));
    }
    display() {
        fill(0);
        ellipse(this.x, this.y, this.w * 2, this.h * 2);
    }
    update() {
        switch (this.direction) {
            case "left":
                this.x -= this.velocity;
                break;
            case "right":
                this.x += this.velocity;
                break;
            case "up":
                this.y -= this.velocity;
                break;
            case "down":
                this.y += this.velocity;
                break;
        }
        for (let i = 0; i < this.smokeParticles.length; i++) {
            let currParticle = this.smokeParticles[i];
            if (currParticle.transparency > 0) {
                currParticle.run();
                currParticle.y -= random(-1, 3.75);
                currParticle.x += random(-1.5, 1.5);
            }
        }
        // z = v0sin(theta) - 1/2gt^2 from wikipedia lol I kind of forgot
        this.z = this.initalYVelocity * this.t * 0.707 - (0.5 * this.gravityAcceleration * (this.t * this.t));
        if (this.z < 0) {
            // shoot out particles, so set z below so collisions stop running (cannot splice so particles still run)
            this.z = -7;
            this.w = 0;
            this.h = 0;
            // I forgot to do this and wondered why I did not work skull
            if (this.explosionParticles.length === 0) {
                this.createExplosionParticles();
            }
            for (let i = 0; i < this.explosionParticles.length; i++) {
                let currParticle = this.explosionParticles[i];
                if (currParticle.transparency > 0) {               
                    currParticle.run();
                }
            }
            
            // once timer done set this.t back to 0 for next cannonball
        } else {
            this.t++;
        }
    }
}
class Tank {
    constructor(x, y, w, h) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
    }
}
class Crossbow extends Tank {
    constructor(x, y, w, h, enemy) {
        super(x, y, w, h);
        this.enemy = enemy;
        this.arrows = [];
        this.cooldownTimer = 40;
        this.theta = atan2(this.y - this.enemy.y, this.x - this.enemy.x);

    }
    display() {
        pushMatrix();
        translate(this.x, this.y);
        //rotate(atan2(this.y - this.enemy.y, this.x - this.enemy.x));
        rotate(this.theta);
        fill(150, 60, 60);
        rect(0 - this.w / 2, 0 - this.h / 2, this.w, this.h);
        fill(20);
        rect(0 - this.w / 16, 0 - this.h / 2, this.w / 8, this.h / 2);
        //rotate(-this.theta); un rotate and then rotate by snapshot theta if we want arrows to go in fired direction rather than rotating with Crossbow
        this.updateArrows();
        popMatrix();
        
    }
    fireArrow() {
        if (input[32] && this.cooldownTimer < 0) {
            let newArrow;
            pushMatrix();
                newArrow = new Arrow(0, 0, 5, 5, 5, 6);
            popMatrix();
            this.arrows.push(newArrow);
            this.cooldownTimer = 100;
        }
    }
    updateArrows() {
        this.fireArrow();
        this.cooldownTimer--;
        this.theta = atan2(this.y - (this.enemy.y + this.enemy.w / 2), this.x - (this.enemy.x + this.enemy.w / 2));
        println(this.theta);
        for (let i = 0; i < this.arrows.length; i++) {
            let currArrow = this.arrows[i];
            currArrow.display();
            currArrow.x += -currArrow.velocity;
        }
    }
}
class Cannon {
    constructor(x, y, w, h, appearance) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.appearance = appearance;
        this.cannonballs = [];
        this.firing = true; // hard coded to true until we have enemies
        this.reloadTimer = 0;
    }
    display() {
        image(img[this.appearance], this.x, this.y);
    }
    load(amount) {
        for (let i = 0; i < amount; i++) {
            this.cannonballs.push(new Cannonball(this.x, this.y, 8, 8, 20, 25, "left"))
        }
        
    }
    fire() {
        if (this.firing && this.reloadTimer <= 0) {
            this.cannonballs.push(new Cannonball(this.x, this.y, 5, 5, 20, 10, "left"));
            this.reloadTimer = 100;
        }
    }
    update() {
        // move this outside to check against outer objects, perhaps?
        for (let i = this.cannonballs.length - 1; i >= 0; i--) {

            let currBall = this.cannonballs[i];
            currBall.display();
            currBall.update();
        }
        if (this.reloadTimer > 0) {
            this.reloadTimer--;
        }
    }
    // findEntitesWithinRange(enemies, items) {
    //     while (enemies.length !== 0) {
    //         let currEnemy = enemies.pop();
    //         const this.lifetime
    //         currEnemy.velocity;
    //     }
    // }
}
class MovingCannon extends Tank {
    constructor(x, y, w, h, health, tankType, cannonType) {
        super(x, y, w, h);
        this.cannon = new Cannon(this.x, this.y + this.w / 3, this.w / 2, this.h / 2, cannonType);
        this.health = health;
        this.tankType = tankType;
        this.velocity = 3;
        this.direction = "left";
        this.firing = true; // hard coded to true until we have enemies
    }
    display() {
        image(img[this.tankType], this.x, this.y);
        this.cannon.display();
    }
    move() {
        if (input[LEFT]) {
            this.x -= this.velocity;
        }
        if (input[RIGHT]) {
            this.x += this.velocity;
        }
        if (input[DOWN]) {
            this.y += this.velocity;
        }
        if (input[UP]) {
            this.y -= this.velocity;
        }
        
    }
    update() {
        if (input[32]) {
            this.cannon.fire();
        }
        this.cannon.update();
        this.cannon.display();
        this.cannon.x = this.x
        this.cannon.y = this.y;
    }
    
}
class Enemy {
    constructor(x, y, w, h, velocity, health) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.velocity = velocity;
        this.health = health;
    }
}
// Stores data for one tile during pathfinding... g is distance travelled from the start, h is estimated distance to goal, and f is total score (g + h). the parent lets us reconstruct the final path when we reach the goal
const G_VALUES = [1, 3, 6, 5, 4];
class Node {
    constructor(g, h, type, parent, x = 0, y = 0) {
        this.x = x;
        this.y = y;
        this.w = 25
        this.h = 25;
        this.cost = G_VALUES[type];
        this.type = type;
        this.visited = false;
        this.g = g;
        this.h = h;
        this.f = g + h;

        this.parent = parent;
    }
    display() {
        switch(this.type) {
            case 0: // standard
                fill(25, 195, 37);
                rect(this.x, this.y, this.w, this.h);
                break;
            case 1: // sand
                fill(225, 245, 200);
                rect(this.x, this.y, this.w, this.h);
                break;
            case 2: // rocks
                fill(189, 192, 200);
                rect(this.x, this.y, this.w, this.h);
                break;
            case 3: // farmland
                fill(225, 225, 20);
                rect(this.x, this.y, this.w, this.h);
                break;
            case 4: // woods
                fill(5, 135, 17);
                rect(this.x, this.y, this.w, this.h);
                break;
        }
    }
}

function terrian(value, col, row) {
    switch(value) {
        case 0:
            return new Node(Infinity, Infinity, 0, null, col, row);
        case 1:
            return new Node(Infinity, Infinity, 1, null, col, row);
        case 2:
            return new Node(Infinity, Infinity, 2, null, col, row);
        case 3:
            return new Node(Infinity, Infinity, 3, null, col, row);
        case 4:
            return new Node(Infinity, Infinity, 4, null, col, row);
    }
}

// Path for pathfinding where 0 is path and 1 is blocked area
// manually add nodes here
const map = [
    [terrian(0, 0, 0), terrian(0, 1, 0), terrian(0, 2, 0), terrian(0, 3, 0), terrian(0, 4, 0), terrian(0, 5, 0), terrian(0, 6, 0), terrian(0, 7, 0), terrian(0, 8, 0), terrian(3, 9, 0), terrian(3, 10, 0), terrian(3, 11, 0)], 

    [terrian(0, 0, 1), terrian(2, 1, 1), terrian(2, 2, 1), terrian(2, 3, 1), terrian(2, 4, 1), terrian(2, 5, 1), terrian(1, 6, 1), terrian(1, 7, 1), terrian(1, 8, 1), terrian(3, 9, 1), terrian(3, 10, 1), terrian(3, 11, 1)],  

    [terrian(0, 0, 2), terrian(2, 1, 2), terrian(2, 2, 2), terrian(2, 3, 2), terrian(2, 4, 2), terrian(1, 5, 2), terrian(1, 6, 2), terrian(1, 7, 2), terrian(0, 8, 2), terrian(3, 9, 2), terrian(3, 10, 2), terrian(3, 11, 2)], 

    [terrian(0, 0, 3), terrian(2, 1, 3), terrian(2, 2, 3), terrian(2, 3, 3), terrian(2, 4, 3), terrian(2, 5, 3), terrian(1, 6, 3), terrian(1, 7, 3), terrian(1, 8, 3), terrian(3, 9, 3), terrian(3, 10, 3), terrian(3, 11, 3)],

    [terrian(4, 0, 4), terrian(2, 1, 4), terrian(2, 2, 4), terrian(2, 3, 4), terrian(2, 4, 4), terrian(1, 5, 4), terrian(1, 6, 4), terrian(1, 7, 4), terrian(1, 8, 4), terrian(0, 9, 4), terrian(0, 10, 4), terrian(0, 11, 4)],

    [terrian(4, 0, 5), terrian(2, 1, 5), terrian(2, 2, 5), terrian(4, 3, 5), terrian(2, 4, 5), terrian(1, 5, 5), terrian(1, 6, 5), terrian(0, 7, 5), terrian(1, 8, 5), terrian(0, 9, 5), terrian(0, 10, 5), terrian(0, 11, 5)],

    [terrian(4, 0, 6), terrian(2, 1, 6), terrian(0, 2, 6), terrian(0, 3, 6), terrian(0, 4, 6), terrian(0, 5, 6), terrian(1, 6, 6), terrian(1, 7, 6), terrian(1, 8, 6), terrian(0, 9, 6), terrian(0, 10, 6), terrian(0, 11, 6)],

    [terrian(1, 0, 7), terrian(1, 1, 7), terrian(1, 2, 7), terrian(1, 3, 7), terrian(1, 4, 7), terrian(0, 5, 7), terrian(1, 6, 7), terrian(4, 7, 7), terrian(1, 8, 7), terrian(1, 9, 7), terrian(1, 10, 7), terrian(0, 11, 7)], 

    [terrian(3, 0, 8), terrian(3, 1, 8), terrian(3, 2, 8), terrian(3, 3, 8), terrian(3, 4, 8), terrian(3, 5, 8), terrian(3, 6, 8), terrian(4, 7, 8), terrian(4, 8, 8), terrian(4, 9, 8), terrian(0, 10, 8), terrian(0, 11, 8)], 

    [terrian(3, 0, 9), terrian(3, 1, 9), terrian(3, 2, 9), terrian(3, 3, 9), terrian(3, 4, 9), terrian(3, 5, 9), terrian(3, 6, 9), terrian(4, 7, 9), terrian(4, 8, 9), terrian(4, 9, 9), terrian(0, 10, 9), terrian(0, 11, 9)],  

    [terrian(3, 0, 10), terrian(3, 1, 10), terrian(3, 2, 10), terrian(3, 3, 10), terrian(3, 4, 10), terrian(3, 5, 10), terrian(3, 6, 10), terrian(4, 7, 10), terrian(0, 8, 10), terrian(0, 9, 10), terrian(0, 10, 10), terrian(0, 11, 10)], 

    [terrian(3, 0, 11), terrian(3, 1, 11), terrian(3, 2, 11), terrian(3, 3, 11), terrian(3, 4, 11), terrian(3, 5, 11), terrian(3, 6, 11), terrian(0, 7, 11), terrian(0, 8, 11), terrian(0, 9, 11), terrian(0, 10, 11), terrian(0, 11, 11)], 
];
function prioritize(ourlist, min, max, target) {
    var pivot = min + floor((max - min) / 2);
    if (ourlist.length === 0) {
        return 0;
    }
    if (target < ourlist[ourlist.length - 1].g) {
        return ourlist.length;
    }
    if (ourlist.length - 1 >= 0 && target > ourlist[0].g) {
        return 0;
    }
    if (target === ourlist[pivot].g || (target > ourlist[pivot].g && pivot - 1 >= 0 && ourlist[pivot - 1].g >= target)) {
        return pivot;
    }
    if (target < ourlist[pivot].g && pivot + 1 < ourlist.length && ourlist[pivot + 1].g <= target) {
        return pivot + 1;
    }
    if (ourlist[pivot].g < target) {
        return prioritize(ourlist, min, pivot - 1, target);
    }
    return prioritize(ourlist, pivot + 1, max, target);
}
class Wolf extends Enemy {
    constructor(x, y, w, h, velocity, health) {
        super(x, y, w, h, velocity, health);
        this.path = [];
        this.currentPath = [];
        this.checkAgain = true;
        this.tileSize = 50;
        this.moving = false;
        this.targetX = x;
        this.targetY = y;
    }
    display() {
        // dummy rect, graphic in progress by @happyyes
        fill(120);
        rect(this.x, this.y, this.w, this.h);
    }
    pathfinding() {

        let start = {
            x: floor(this.x / this.tileSize),
            y: floor(this.y / this.tileSize)
        };
        
        // Current target tile eventually this can be changed to the base position
        let goal = {
            x: 2,
            y: 1
        };

        // Open nodes we still need to search
        // Closed nodes already searched (added visited property)
        let open = [];
        let closed = [];
        let firstNode = map[start.y][start.x];
        firstNode.h = abs(goal.x - start.x) + abs(goal.y - start.y);
        firstNode.g = 0;
        firstNode.f = firstNode.h;

        open.push(firstNode);

        while (open.length !== 0) {
            // since open is a priority queue, we can just dequeue and get the least F option.
            let current = open.pop();

            // reached the base!
            if (current.x === goal.x && current.y === goal.y) {
                let reversePath = [];
                while (current.parent !== null) {
                    if (current.x > current.parent.x) {
                        reversePath.push("R");
                    } else if (current.x < current.parent.x) {
                        reversePath.push("L");
                    } else if (current.y > current.parent.y) {
                        reversePath.push("D");
                    } else {
                        reversePath.push("U");
                    }
                    current = current.parent;     
                }

                this.path = reversePath.reverse();
                println(this.path);
                return;
            }

            closed.push(current);
            // I added down below current.visited = true;
            //open.splice(lowestIndex, 1);
            
            // search neighborring tiles (no diagonal rn)
            let directions = [
                {x: 1, y: 0},
                {x: -1, y: 0},
                {x: 0, y: 1},
                {x: 0, y: -1}
            ];

            for (let i = 0; i < directions.length; i++) {

                let newX = current.x + directions[i].x;
                let newY = current.y + directions[i].y;

                if (newX < 0 || newY < 0 || newY >= map.length || newX >= map[0].length) {
                    continue;
                }

                // switch through the various types of tiles and then add them instead of a constant 1 g
                let newG = -1;
                let currNeighbor = map[newY][newX];
                if (currNeighbor.x === firstNode.x && currNeighbor.y === firstNode.y) continue;
                switch(currNeighbor.type) {
                    case 0: // standard
                        newG = 1;
                        break;
                    case 1: // sand
                        newG = 3;
                        break;
                    case 2: // rocks
                        newG = 6;
                        break;
                    case 3: // farmland
                        newG = 5;
                        break;
                    case 4: // woods
                        newG = 4;
                        break;
                }
                let tentativeG = current.g + newG;

                if (tentativeG < currNeighbor.g) {

                    let h = abs(goal.x - newX) + abs(goal.y - newY);
                    currNeighbor.g = tentativeG;
                    currNeighbor.h = h;
                    currNeighbor.f = tentativeG + h + 1;
                    // add in priority order
                    let spot = prioritize(open, 0, open.length, currNeighbor.f);
                    
                    currNeighbor.parent = current;
                    open.splice(spot, 0, currNeighbor);
                }
                
            }
            current.visited = true;
        }
    }
    update() {
        if (this.currentPath.length === 0 && this.checkAgain) {
            this.pathfinding();
            this.checkAgain = false;
            for (let i = this.path.length - 1; i >= 0; i--) {
                this.currentPath.push(this.path[i]);
            }
        }

        // each instruction, reset those to 0.
        let currentVelocityInstruction = {
            x: 0,
            y: 0
        };
        if (this.currentPath.length > 0 && !this.moving) {

            let instruction = this.currentPath[this.currentPath.length - 1];

            switch (instruction) {

                case "R":
                    this.targetX = this.x + this.tileSize;
                    break;
                
                case "L":
                    this.targetX = this.x - this.tileSize;
                    break;
                
                case "D":
                    this.targetY = this.y + this.tileSize;
                    break;
                
                case "U":
                    this.targetY = this.y - this.tileSize;
                    break;
                    
                default:
                    println("this should never occur");
                break; 
            }

            // remove last element (path is backwards to keep it O(1))
            this.currentPath.pop();
            this.moving = true;
        
        }
        if (this.moving) {

            if (this.x < this.targetX) {
                this.x += this.velocity;
            }

            if (this.x > this.targetX) {
                this.x -= this.velocity;
            }

            if (this.y < this.targetY) {
                this.y += this.velocity;
            }

            if (this.y > this.targetY) {
                this.y -= this.velocity;
            }

            if (abs(this.x - this.targetX) <= this.velocity && abs(this.y - this.targetY) <= this.velocity) {
                

                this.x = this.targetX;
                this.y = this.targetY;
                this.x = round(this.x / 50) * 50;
                this.y = round(this.y / 50) * 50;

                this.moving = false;
            }
        }
    }
    checkEdges() {
        return this.x + this.w < width 
            && this.x > 0 
            && this.y + this.h < height
            && this.y > 0;
    }
}
class InfoComponent {
    constructor(x, y, w, h, source) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.source = source;
    }
    display() {
        if (mouseToRectCollide(mouseX, mouseY, source)) {
            fill(210, 210, 220, 100);
            rect(this.x, this.y, this.w, this.h, 12);
            fill(20, 100);
            text("Health: " + this.source.health, this.x + this.w / 6, this.y + this.w / 6);
            text("Damage: " + this.x + this.w / 6, this.y + this.h / 3);
        }
    }
}
class HomeBase {
    constructor(x, y, w, h, health) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.health = health;
    }
    display() {
        fill(0, 0, 80);
        rect(this.x, this.y, this.w, this.h);
        fill(255);

    }
}
class ShopButton {
    constructor(x, y, w, h, cost, item) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.cost = cost;
        this.item = item;
        this.createdPlaceholder = false;
        this.canPlace = false;
        this.placed = true;
        this.followMouse = false;
    }
    createIcon(item) {
        switch(item) {
            case "tank1":
                return image(img[item], this.x + 5, this.y);
            case "tank2":
                return image(img[item], this.x + 5, this.y);
            case "tank3":
                return image(img[item], this.x + 5, this.y);
        }
    }
    createPlaceable(item) {
        switch(item) {
            case "tank1":
                return image(img[item], mouseX - this.w / 2, mouseY + 5 - this.h / 2);
            case "tank2":
                return image(img[item], mouseX - this.w / 2, mouseY + 5 - this.h / 2);
            case "tank3":
                return image(img[item], mouseX - this.w / 2, mouseY + 5 - this.h / 2);
        }
    }
    createItem(item) {
        switch(item) {
            // internet seems divided on whether this is bad practice or not so let me know in the comments.
            // The mdn docs mention this is possible on the switch page therefore I think it is okay.
            case "tank1":
                return new MovingCannon(mouseX - this.w / 2, mouseY - this.h / 2, this.w, this.h, 200, "tank1", "cannon");
            case "tank2":
                return new MovingCannon(mouseX - this.w / 2, mouseY - this.h / 2, this.w, this.h, 200, "tank2", "cannon");
            case "tank3":
                return new MovingCannon(mouseX - this.w / 2, mouseY - this.h / 2, this.w, this.h, 200, "tank3", "cannon");
            default:
                return println("this should never occur");
        }
    }
    display() {
        this.createIcon(this.item);   
        if (this.placed && mouseToRectCollide(mouseX, mouseY, this)) {
            fill(0, 0, 0, 40);
            rect(this.x, this.y, this.w, this.h);
            if (clicked) {
                this.placed = false;
                this.followMouse = true;
                // add price controls later
                this.createdPlaceholder = true;     
            }
            this.canPlace = false;
        } else {
            this.canPlace = true;
            playerTanks.forEach((tank) => {
                if (rectToRectCollide({x: mouseX - 20, y: mouseY - 20, w: 40, h: 40}, tank)) {
                    this.canPlace = false;
                }
            });
            
        }
        if (this.createdPlaceholder) {
            if (!this.placed) {
                this.createPlaceable(this.item);
            }
            
            if (!this.canPlace && mouseX < this.x) {
                fill(255, 0, 0, 40);
                rect(mouseX - 20, mouseY - 20, 40, 40);
            }
        }
        if (this.followMouse) {
            if (this.canPlace && clicked && mouseX < this.x - 40) {
                playerTanks.push(this.createItem(this.item));
                this.canPlace = false; 
                this.followMouse = false;
                this.placed = true;     
            }
        }  
    }
}

class TankMenu {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.sliding = "null";
        this.tankButtons = [];
        this.tankButtonsCreated = false;
    }
    createButtons() {
        // the x values here are the button overlays, not the actual tanks
        this.tankButtons.push(new ShopButton(this.x + 20, this.y + 25, 60, 50, 10, "tank1"));
        this.tankButtons.push(new ShopButton(this.x + 20, this.y + 80, 60, 50, 10, "tank2"));
        this.tankButtons.push(new ShopButton(this.x + 20, this.y + 135, 60, 50, 10, "tank3"));
    }
    display() {
        if (this.tankButtonsCreated === false) {
            this.createButtons();
            this.tankButtonsCreated = true;
        }
        
        fill(140, 180, 210);
        rect(this.x - 20, this.y + 280, 20, 40, 5);
        fill(30);
        if (this.sliding === "null" || this.sliding === "out") {
            triangle(this.x - 15, this.y + 300, this.x - 5, this.y + 290, this.x - 5, this.y + 310);
        } else {
            triangle(this.x - 5, this.y + 300, this.x - 15, this.y + 290, this.x - 15, this.y + 310);
        }
        fill(240);
        rect(this.x, this.y, 100, 600);
        for (let i = 20; i < 560; i += 55) {
            fill(220);
            rect(this.x + 20, i, 60, 50, 5);
            
            fill(0);
            text("Tank here", this.x + 50, i + 25);
        }
        for (let i = 0; i < this.tankButtons.length; i++) {
            this.tankButtons[i].display();
        }
    }
    update() {
        if (rectToRectCollide({x: mouseX, y: mouseY, w: 0, h: 0}, {x: this.x - 20, y: this.y + 280, w: 20, h: 40})) {
            if (clicked) {
                if (this.sliding === "null") {
                    this.sliding = this.x > 550 ? "out" : "in";
                } else if (this.sliding === "out") {
                    this.sliding = "in";
                } else if (this.sliding === "in") {
                    this.sliding = "out";
                }
            }
            fill(0, 0, 0, 50);
            rect(this.x - 20, this.y + 280, 20, 40, 5);
        } 

        if (this.x > 500 && this.sliding === "out") {
            this.x -= 2;
        } else if (this.x < 600 && this.sliding === "in") {
            this.x += 2;
        } else if (this.x <= 500 || this.x >= 600) {
            this.sliding = "null";
        }
        for (let i = 0; i < this.tankButtons.length; i++) {
            if (this.tankButtons[i].created !== null) {
                this.tankButtons[i].x = this.x + 20;
                this.tankButtons[i].x = this.x + 20;
            }
            this.tankButtons[i].x = this.x + 20;
            //this.tankButtons[i].item.y = this.y;
            //this.tankButtons[i].item.cannon.y = this.y;
        }

    }
}

class Button {
    constructor(x, y, r, appearance, sceneTo) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.appearance = appearance;
        this.sceneTo = sceneTo;
        this.border = 2;
    }
    run() {
        pushStyle();
        stroke(255, 255, 255);
        // if hovered
        if (dist(this.x, this.y, mouseX, mouseY) < this.r) {
            fill(0, 80, 200);
            if (clicked) {
                scene = this.sceneTo;
            } else {
                strokeWeight(this.border * 2);
            }
        } else {
            fill(40, 120, 230);
            strokeWeight(this.border);
        }
        ellipse(this.x, this.y, this.r * 2, this.r * 2);

        // switching between the different button types
        fill(255);
        switch (this.appearance) {
            case "restart":
                pushStyle();
                stroke(255);
                strokeWeight(2);
                triangle(this.x + this.r * 0.55, this.y, this.x + this.r * 0.55 - 5, this.y + 6, this.x + this.r * 0.55 + 3, this.y + 7);
                strokeWeight(5);
                noFill();
                arc(this.x, this.y, this.r * 1.1, this.r * 1.1, 30, 300);

                popStyle();
                break;
            case "back":
                triangle(this.x - (this.r / 1.4), this.y, this.x - this.r / 2.5, this.y - this.r / 2.75, this.x - this.r / 2.5, this.y + this.r / 2.75);
                rect(this.x - this.r / 2.5, this.y - this.r / 4, this.r, this.r / 2);
                break;
            case "how":
                // I hate myself too, it is all good
                pushStyle();
                textSize(64);
                text("?", this.x, this.y);
                popStyle();
                break;
            case "play":
                triangle(this.x - this.r / 2.2, this.y - this.r / 1.5, this.x - this.r / 2.2, this.y + this.r / 1.5, this.x + this.r / 2 + 3, this.y);
                break;
            case "lead":
                break;
        }
        popStyle();
    }
}
var playButton = new Button(200, 250, 40, "play", "game");
var howButton = new Button(100, 300, 40, "how", "how");
var leadButton = new Button(300, 300, 40, "lead", "lead");
var backButton = new Button(350, 350, 30, "back", "menu");
var restartButton = new Button(200, 330, 30, "restart", "menu");
var bullet = new Bullet(100, 100, 15, 4);
let wolf = new Wolf(0, 300, 50, 50, 0.5, 100);
let myCrossbow = new Crossbow(400, 120, 40, 40, wolf);

let component = new TankMenu(599, 0);

// Particles
class Particle {
    constructor(x, y, size, velocity, color, timer) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.angle = random(0, 360);
        this.velocity = velocity;
        this.r = random(2, 4);
        this.color = color;
        this.transparency = timer;
    }
    run() {
        fill(this.color.red, this.color.green, this.color.blue, this.transparency);
        ellipse(this.x, this.y, this.size, this.size);
        // fine I will use basic trig rather than random. Basically think of velocity as a vector (b/c it is) and then I am breaking it down into its x and y components. I can explain more if you have questions.
        this.x += this.velocity * cos(this.angle);
        this.y += this.velocity * sin(this.angle);
        // I think this should be fine, idk let's see
        this.transparency -= random(4, 5);
    }
}


function game() {
	scene = "game";
}

// image loading
var curLoad = 0;
function load(s) {
    var obj = Object.keys(img);
    var imgKey = obj[curLoad];
    img[obj[curLoad]] = img[obj[curLoad]]();
        
    curLoad++;
        
    if (curLoad >= obj.length) {
        scene = s;
    }
    
    pushStyle();
        background(0, 0, 200);
        fill(255);
        textSize(30);
        //text("Loading\n " + obj[curLoad], width/2, height/2.5);
    popStyle();
}

function menu() {
	// change to softer gradient
	background(140, 255, 50);

    // placeholder code to see where pathfinding is
    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            switch(map[c][r].type) {
                case 0: // standard
                    fill(25, 195, 37);
                    //rect(this.x, this.y, this.w, this.h);
                    break;
                case 1: // sand
                    fill(225, 245, 200);
                    //rect(this.x, this.y, this.w, this.h);
                    break;
                case 2: // rocks
                    fill(189, 192, 200);
                    //rect(this.x, this.y, this.w, this.h);
                    break;
                case 3: // farmland
                    fill(225, 225, 20);
                    //rect(this.x, this.y, this.w, this.h);
                    break;
                case 4: // woods
                    fill(5, 135, 17);
                    //rect(this.x, this.y, this.w, this.h);
                    break;
            }
            rect(r * 50, c * 50, 50, 50);
        }
    }
    fill(255);
    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            pushStyle();
            textSize(12);
            fill(0)
            text("f:" + map[r][c].f, c * 50 + 25, r * 50 + 25);
            popStyle();
        }
    }
	

    bullet.display();
    
    wolf.display();
    wolf.update();
    component.display();
    component.update();
    image(img.tank1, 10, 250);
    image(img.tank2, 50, 350);
    image(img.tank3, 410, 450);
    for (let i = 0; i < playerTanks.length; i++) {
        playerTanks[i].display();
        playerTanks[i].update();
    }

    myCrossbow.display();
    //myCrossbow.updateArrows();

    fill(255, 0, 0);
    text( floor(wolf.x / 50) + "," + floor(wolf.y / 50), wolf.x, wolf.y - 20 );

}

function how() {
	background(0);
	pushStyle();
		textSize(15);
		text("The code has lots of unfinished pieces \n because this is currently a demo. \n Click to shoot, pull the mouse opposite the direction \n you want to go.", width / 2, height / 2);
	popStyle();
	backButton.run();
}

function lead() {
	background(0);
}
draw = function() {
	background(0, 0, 0);
    
	
	switch(scene) {
        case "load":
            load("menu");
            break;
		case "menu":
			menu();
			break;
		case "game":
			game();
			break;
		case "how":
			how();
			break;
		case "lead":
			lead();
			break;
	}	
	
	clicked = false;
};

keyPressed = (() => input[keyCode] = true);

keyReleased = (() => input[keyCode] = false);


}

runPJS(program);

// Add reload button on KA --> <script>