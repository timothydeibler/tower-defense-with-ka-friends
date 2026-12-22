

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
    "crossbow": function() {
        background(0, 0);
        noStroke();
        scale(0.175, 0.175);

        rect(95, 185, 220, 5);

        fill(120, 69, 36);

        pushMatrix();
        translate(60, 0);

        scale(0.7, 1);

        beginShape();
        curveVertex(192, 122);
        curveVertex(192, 90);
        curveVertex(192, 141);
        curveVertex(190, 156);
        curveVertex(181, 156);
        curveVertex(181, 171);
        curveVertex(181, 183);
        curveVertex(175, 184);
        curveVertex(172, 197);
        curveVertex(171, 223);
        curveVertex(171, 255);
        curveVertex(178, 262);
        curveVertex(178, 272);
        curveVertex(182, 293);
        curveVertex(186, 296);
        curveVertex(186, 305);
        curveVertex(190, 313);
        curveVertex(195, 316);
        curveVertex(195, 324);
        curveVertex(192, 330);
        curveVertex(193, 343);
        curveVertex(196, 353);
        curveVertex(199, 354);
        curveVertex(203, 361);
        curveVertex(207, 361);
        curveVertex(210, 355);
        curveVertex(214, 354);
        curveVertex(214, 333);
        curveVertex(207, 324);
        curveVertex(207, 319);
        curveVertex(211, 316);
        curveVertex(214, 310);
        curveVertex(214, 299);
        curveVertex(221, 297);
        curveVertex(221, 288);
        curveVertex(219, 269);
        curveVertex(227, 266);
        curveVertex(229, 240);
        curveVertex(228, 190);
        curveVertex(218, 186);
        curveVertex(215, 163);
        curveVertex(215, 153);
        curveVertex(208, 152);
        curveVertex(207, 90);
        curveVertex(207, 120);
        endShape();
        popMatrix();

        fill(110, 60, 38);

        beginShape();
        curveVertex(157, 102);
        curveVertex(157, 102);
        curveVertex(129, 115);
        curveVertex(104, 138);
        curveVertex(89, 164);
        curveVertex(82, 176); 
        curveVertex(73, 185);
        curveVertex(60, 191);
        curveVertex(69, 203);
        curveVertex(90, 210);
        curveVertex(99, 178);
        curveVertex(121, 143);
        curveVertex(164, 116);
        curveVertex(170, 120);
        curveVertex(203, 120);
        curveVertex(229, 121);
        curveVertex(235, 115);
        curveVertex(244, 122);
        curveVertex(262, 126);
        curveVertex(278, 135);
        curveVertex(292, 150);
        curveVertex(302, 175);
        curveVertex(303, 199);
        curveVertex(308, 213);
        curveVertex(327, 213);
        curveVertex(345, 205);
        curveVertex(325, 189);
        curveVertex(303, 141);
        curveVertex(251, 100);
        curveVertex(237, 83);
        curveVertex(225, 103);
        curveVertex(180, 102);
        curveVertex(166, 80);
        curveVertex(157, 103);
        curveVertex(157, 103);
        endShape();

        fill(105, 49, 34);

        beginShape();
        curveVertex(162, 81);
        curveVertex(162, 91);
        curveVertex(148, 69);
        curveVertex(147, 38);
        curveVertex(154, 32);
        curveVertex(178, 33);
        curveVertex(216, 34);
        curveVertex(243, 35);
        curveVertex(254, 38);
        curveVertex(255, 45);
        curveVertex(255, 57);
        curveVertex(254, 71);
        curveVertex(245, 81);
        curveVertex(240, 86);
        curveVertex(234, 83);
        curveVertex(240, 71);
        curveVertex(244, 56);
        curveVertex(244, 49);
        curveVertex(230, 49);
        curveVertex(193, 48);
        curveVertex(167, 48);
        curveVertex(159, 51);
        curveVertex(160, 64);
        curveVertex(163, 72);
        curveVertex(166, 88);
        curveVertex(166, 79);
        endShape();

        stroke(0);

        line(90, 210, 185, 282);
        line(315, 215, 216, 283);

        noStroke();

        fill(150);

        triangle(200, 60, 210, 90, 190, 90);

        fill(161, 85, 64);

        beginShape();
        curveVertex(189, 244);
        curveVertex(189, 245);
        curveVertex(188, 215);
        curveVertex(189, 197);
        curveVertex(191, 187);
        curveVertex(191, 174);
        curveVertex(190, 164);
        curveVertex(196, 172);
        curveVertex(196, 186);
        curveVertex(196, 199);
        curveVertex(195, 214);
        curveVertex(193, 225);
        curveVertex(190, 245);
        curveVertex(190, 246);
        endShape();

        fill(156, 102, 87);

        beginShape();
        curveVertex(215, 207);
        curveVertex(215, 207);
        curveVertex(209, 218);
        curveVertex(208, 229);
        curveVertex(208, 243);
        curveVertex(205, 256);
        curveVertex(198, 265);
        curveVertex(203, 264);
        curveVertex(211, 254);
        curveVertex(211, 234);
        curveVertex(215, 208);
        curveVertex(215, 208);
        endShape();

        fill(156, 94, 53);

        beginShape();
        curveVertex(204, 201);
        curveVertex(204, 201);
        curveVertex(204, 182);
        curveVertex(202, 167);
        curveVertex(209, 177);
        curveVertex(209, 188);
        curveVertex(208, 197);
        curveVertex(205, 201);
        curveVertex(205, 201);
        endShape();

        fill(186, 91, 72);

        beginShape();
        curveVertex(200, 218);
        curveVertex(200, 218);
        curveVertex(193, 242);
        curveVertex(189, 258);
        curveVertex(191, 273);
        curveVertex(194, 285);
        curveVertex(196, 297);
        curveVertex(196, 284);
        curveVertex(194, 259);
        curveVertex(201, 217);
        curveVertex(201, 217);
        endShape();

        fill(158, 71, 71);

        beginShape();
        curveVertex(202, 211);
        curveVertex(202, 211);
        curveVertex(207, 205);
        curveVertex(211, 200);
        curveVertex(207, 209);
        curveVertex(203, 210);
        curveVertex(203, 210);
        endShape();

        fill(156, 79, 53);

        beginShape();
        curveVertex(199, 306);
        curveVertex(199, 306);
        curveVertex(199, 286);
        curveVertex(203, 274);
        curveVertex(205, 281);
        curveVertex(205, 292);
        curveVertex(200, 307);
        curveVertex(200, 307);
        endShape();

        fill(138, 79, 58);

        beginShape();
        curveVertex(201, 313);
        curveVertex(201, 313);
        curveVertex(200, 325);
        curveVertex(198, 334);
        curveVertex(199, 344);
        curveVertex(204, 353);
        curveVertex(203, 341);
        curveVertex(201, 312);
        curveVertex(201, 312);
        endShape();

        fill(150, 78, 52);

        beginShape();
        curveVertex(200, 160);
        curveVertex(200, 161);
        curveVertex(200, 134);
        curveVertex(200, 124);
        curveVertex(204, 153);
        curveVertex(199, 159);
        curveVertex(199, 159);
        endShape();

        fill(168, 108, 86);

        beginShape();
        curveVertex(199, 101);
        curveVertex(199, 101);
        curveVertex(200, 96);
        curveVertex(201, 93);
        curveVertex(201, 98);
        curveVertex(199, 101);
        curveVertex(199, 101);
        endShape();

        fill(143, 113, 81);

        beginShape();
        curveVertex(238, 96);
        curveVertex(238, 96);
        curveVertex(239, 108);
        curveVertex(245, 110);
        curveVertex(257, 115);
        curveVertex(275, 125);
        curveVertex(286, 132);
        curveVertex(254, 107);
        curveVertex(238, 95);
        curveVertex(238, 95);
        endShape();

        fill(194, 98, 74);

        beginShape();
        curveVertex(285, 136);
        curveVertex(285, 136);
        curveVertex(289, 143);
        curveVertex(298, 153);
        curveVertex(300, 164);
        curveVertex(303, 174);
        curveVertex(305, 189);
        curveVertex(305, 184);
        curveVertex(307, 171);
        curveVertex(304, 157);
        curveVertex(285, 136);
        curveVertex(285, 136);
        endShape();

        fill(184, 112, 74);

        beginShape();
        curveVertex(294, 138);
        curveVertex(294, 138);
        curveVertex(304, 147);
        curveVertex(310, 158);
        curveVertex(315, 175);
        curveVertex(302, 150);
        curveVertex(294, 137);
        curveVertex(294, 137);
        endShape();

        fill(161, 112, 56);

        beginShape();
        curveVertex(312, 183);
        curveVertex(312, 183);
        curveVertex(308, 192);
        curveVertex(312, 199);
        curveVertex(316, 204);
        curveVertex(311, 209);
        curveVertex(317, 210);
        curveVertex(326, 209);
        curveVertex(320, 200);
        curveVertex(313, 183);
        curveVertex(313, 183);
        endShape();

        fill(145, 78, 42);

        beginShape();
        curveVertex(321, 192);
        curveVertex(321, 192);
        curveVertex(327, 201);
        curveVertex(333, 203);
        curveVertex(336, 203);
        curveVertex(321, 191);
        curveVertex(321, 191);
        endShape();

        beginShape();
        curveVertex(166, 90);
        curveVertex(166, 90);
        curveVertex(162, 99);
        curveVertex(153, 108);
        curveVertex(166, 101);
        curveVertex(166, 90);
        curveVertex(166, 90);
        endShape();

        fill(186, 107, 61);

        beginShape();
        curveVertex(174, 102);
        curveVertex(174, 102);
        curveVertex(162, 110);
        curveVertex(147, 112);
        curveVertex(133, 117);
        curveVertex(116, 129);
        curveVertex(112, 138);
        curveVertex(128, 125);
        curveVertex(144, 121);
        curveVertex(174, 102);
        curveVertex(174, 102);
        endShape();

        beginShape();
        curveVertex(122, 135);
        curveVertex(122, 135);
        curveVertex(111, 141);
        curveVertex(102, 147);
        curveVertex(97, 156);
        curveVertex(91, 164);
        curveVertex(106, 153);
        curveVertex(121, 135);
        curveVertex(121, 135);
        endShape();

        fill(145, 77, 43);

        beginShape();
        curveVertex(125, 134);
        curveVertex(125, 134);
        curveVertex(131, 127);
        curveVertex(137, 127);
        curveVertex(125, 134);
        curveVertex(125, 134);
        endShape();

        beginShape();
        curveVertex(100, 164);
        curveVertex(100, 164);
        curveVertex(92, 168);
        curveVertex(92, 175);
        curveVertex(92, 183);
        curveVertex(90, 192);
        curveVertex(86, 198);
        curveVertex(99, 164);
        curveVertex(99, 163);
        endShape();

        fill(145, 108, 60);

        beginShape();
        curveVertex(83, 181);
        curveVertex(83, 181);
        curveVertex(72, 190);
        curveVertex(66, 191);
        curveVertex(70, 199);
        curveVertex(82, 205);
        curveVertex(90, 205);
        curveVertex(81, 199);
        curveVertex(81, 192);
        curveVertex(83, 180);
        curveVertex(83, 180);
        endShape();

        fill(140, 70, 70);

        beginShape();
        curveVertex(171, 112);
        curveVertex(171, 112);
        curveVertex(186, 116);
        curveVertex(210, 116);
        curveVertex(191, 109);
        curveVertex(177, 104);
        curveVertex(170, 112);
        curveVertex(170, 112);
        endShape();

        fill(161, 85, 63);

        beginShape();
        curveVertex(209, 108);
        curveVertex(209, 108);
        curveVertex(222, 108);
        curveVertex(230, 106);
        curveVertex(234, 104);
        curveVertex(229, 111);
        curveVertex(220, 115);
        curveVertex(210, 108);
        curveVertex(210, 108);
        endShape();

        fill(148, 108, 89);

        beginShape();
        curveVertex(242, 115);
        curveVertex(242, 115);
        curveVertex(247, 118);
        curveVertex(258, 119);
        curveVertex(244, 114);
        curveVertex(244, 114);
        endShape();

        beginShape();
        curveVertex(159, 71);
        curveVertex(159, 72);
        curveVertex(148, 62);
        curveVertex(150, 48);
        curveVertex(150, 39);
        curveVertex(155, 38);
        curveVertex(155, 51);
        curveVertex(160, 72);
        curveVertex(160, 72);
        endShape();

        fill(156, 76, 56);

        beginShape();
        curveVertex(161, 36);
        curveVertex(161, 36);
        curveVertex(180, 36);
        curveVertex(192, 36);
        curveVertex(179, 41);
        curveVertex(164, 40);
        curveVertex(161, 35);
        curveVertex(161, 35);
        endShape();

        fill(186, 105, 93);

        beginShape();
        curveVertex(162, 43);
        curveVertex(161, 43);
        curveVertex(163, 46);
        curveVertex(184, 45);
        curveVertex(196, 44);
        curveVertex(203, 38);
        curveVertex(196, 39);
        curveVertex(174, 43);
        curveVertex(162, 42);
        curveVertex(162, 42);
        endShape();

        fill(207, 95, 67);

        beginShape();
        curveVertex(206, 36);
        curveVertex(206, 36);
        curveVertex(220, 38);
        curveVertex(231, 38);
        curveVertex(239, 38);
        curveVertex(246, 39);
        curveVertex(251, 44);
        curveVertex(243, 42);
        curveVertex(220, 41);
        curveVertex(206, 36);
        curveVertex(206, 36);
        endShape();

        fill(145, 64, 36);

        beginShape();
        curveVertex(206, 44);
        curveVertex(206, 44);
        curveVertex(210, 42);
        curveVertex(224, 43);
        curveVertex(236, 44);
        curveVertex(207, 44);
        curveVertex(207, 44);
        endShape();

        fill(156, 91, 53);

        beginShape();
        curveVertex(249, 47);
        curveVertex(249, 47);
        curveVertex(251, 57);
        curveVertex(251, 65);
        curveVertex(252, 45);
        curveVertex(249, 46);
        curveVertex(249, 46);
        endShape();

        beginShape();
        curveVertex(246, 56);
        curveVertex(246, 56);
        curveVertex(243, 68);
        curveVertex(241, 73);
        curveVertex(246, 71);
        curveVertex(246, 57);
        curveVertex(246, 57);
        endShape();

        beginShape();
        curveVertex(243, 77);
        curveVertex(243, 77);
        curveVertex(237, 82);
        curveVertex(238, 90);
        curveVertex(244, 76);
        curveVertex(244, 76);
        endShape();

        fill(166, 93, 68);

        beginShape();
        curveVertex(198, 250);
        curveVertex(198, 251);
        curveVertex(200, 236);
        curveVertex(202, 232);
        curveVertex(202, 244);
        curveVertex(199, 251);
        curveVertex(199, 251);
        endShape();

        fill(100);

        triangle(200, 60, 200, 90, 190, 90);
        return get();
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
        this.layout = "";
    }
}
class Crossbow extends Tank {
    constructor(x, y, w, h, enemy) {
        super(x, y, w, h);
        this.layout = "crossbow";
        this.enemy = enemy;
        this.arrows = [];
        this.cooldownTimer = 40;
        this.theta = 0;
        this.component = new InfoComponent(this.x, this.y, this.w * 2, this.h * 3, this);

    }
    displayComponent() {
        this.component.display();
    }
    display() {
        // run component logic
        if (mouseToRectCollide(mouseX, mouseY, this )) {
            this.displayComponent();
        }
        pushMatrix();
        translate(this.x, this.y);
        //rotate(atan2(this.y - this.enemy.y, this.x - this.enemy.x));
        rotate(this.theta);
        pushMatrix();
        translate(-(this.w / 2), (this.h / 2) + 17.75);
        rotate(-90);
        image(img.crossbow, 0, 0);
        popMatrix(); 
        //rotate(-this.theta); un rotate and then rotate by snapshot theta if we want arrows to go in fired direction rather than rotating with Crossbow
        this.updateArrows();
        popMatrix();
    }
    fireArrow() {
        if (input[32] && this.cooldownTimer < 0) {
            let newArrow;
            pushMatrix();
                newArrow = new Arrow(0, 0, 5, 5, 5, 7);
            popMatrix();
            this.arrows.push(newArrow);
            this.cooldownTimer = 100;
        }
    }
    updateArrows() {
        this.fireArrow();
        this.cooldownTimer--;
        this.theta = atan2(this.y - (this.enemy.y + this.enemy.w / 2), this.x - (this.enemy.x + this.enemy.w / 2));
        //println(this.enemy.y);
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
        this.layout = "movingCannon";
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
    // so originally I was a good engineer and used Infinity instead of 9999999. 
    // HOWEVER, In the CURSED JAVASCRIPT PROCESSED of making a simple DEEP COPY because 2D arrays in JAVASCRIPT ARE C U R S E D
    // the JSON.parse forced Infinity to null thus I surrended to 9999999....
    switch(value) {
        case 0:
            return new Node(9999999, 9999999, 0, null, col, row);
        case 1:
            return new Node(9999999, 9999999, 1, null, col, row);
        case 2:
            return new Node(9999999, 9999999, 2, null, col, row);
        case 3:
            return new Node(9999999, 9999999, 3, null, col, row);
        case 4:
            return new Node(9999999, 9999999, 4, null, col, row);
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
    constructor(x, y, w, h, velocity, health, basePosition) {
        super(x, y, w, h, velocity, health, basePosition);
        this.path = [];
        this.id = Math.random().toString(16).slice(2);
        this.currentPath = [];
        this.basePosition = basePosition;
        this.checkAgain = true;
        this.tileSize = 50;
        this.moving = false;
        this.maxHealth = this.health;
        this.targetX = x;
        this.targetY = y;
    }
    display() {
        // dummy rect, graphic in progress by @happyyes
        fill(120);
        rect(this.x, this.y, this.w, this.h);
        fill(250, 30, 30);
        rect(this.x, this.y - 10, this.w * (this.health / this.maxHealth), this.w / 10);
    }
    pathfinding() {
        // so we do not modify the global map
        let mapCopy = JSON.parse(JSON.stringify(map));
        let start = {
            x: floor(this.x / this.tileSize),
            y: floor(this.y / this.tileSize)
        };
        
        // Current target tile eventually this can be changed to the base position
        let goal = this.basePosition;

        // Open nodes we still need to search
        // Closed nodes already searched (added visited property)
        let open = [];
        let closed = [];
        let firstNode = mapCopy[start.y][start.x];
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
                println("finished :D");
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
                    if (current.x === start.x && current.y === start.y) {
                        break;
                    }    
                }

                this.path = reversePath.reverse();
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

                if (newX < 0 || newY < 0 || newY >= mapCopy.length || newX >= mapCopy[0].length) {
                    continue;
                }

                // switch through the various types of tiles and then add them instead of a constant 1 g
                let newG = -1;
                let currNeighbor = mapCopy[newY][newX];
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
                    if (open.length > 1 && currNeighbor.x === firstNode.x && currNeighbor.y === firstNode.y) {
                        println("WHAT HAPPENED");
                    } else {
                        open.splice(spot, 0, currNeighbor);
                    }
                    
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
        if (mouseToRectCollide(mouseX, mouseY, this.source)) {
            fill(210, 210, 220, 100);
            rect(this.x, this.y, this.w, this.h, 12);
            fill(20, 100);
            text("Health: " + this.source.health, this.x + this.w / 2, this.y + this.w / 6);
            text("Damage: " + this.source?.arrows[0]?.damage + this.x + this.w / 2, this.y + this.h / 3);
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
            case "crossbow":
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
            case "crossbow_static":  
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
            case "crossbow":
                return new Crossbow(mouseX - this.w / 2, mouseY - this.h / 2, this.w, this.h, new Wolf(-220, 300, 0, 0, 0, 0, 0));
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
        this.tankButtons.push(new ShopButton(this.x + 20, this.y + 195, 60, 50, 10, "crossbow"));
    }
    display() {
        if (this.tankButtonsCreated === false) {
            this.createButtons();
            this.tankButtonsCreated = true;
        }
        
        fill(140, 180, 210);
        rect(this.x - 20, this.y + 280, 20, 40, 5);

        // triangle button display
        fill(30);
        if (this.sliding === "null" || this.sliding === "out") {
            triangle(this.x - 15, this.y + 300, this.x - 5, this.y + 290, this.x - 5, this.y + 310);
        } else {
            triangle(this.x - 5, this.y + 300, this.x - 15, this.y + 290, this.x - 15, this.y + 310);
        }

        // container UI
        fill(240);
        rect(this.x, this.y, 100, 600);

        // looping through the menu slots
        for (let i = 20; i < 560; i += 55) {
            fill(220);
            rect(this.x + 20, i + 5, 60, 50, 5);
            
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
let myCrossbow = new Crossbow(300, 220, 40, 40, wolf);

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

class Wave {
    constructor(enemies, bonus) {
        this.enemies = enemies;
        this.bonus = bonus;
        this.closestEnemyToBase = null;
    }
}

class Base {
    constructor(x, y, w, h, health) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.health = health;
        this.maxHealth = health;
    }
    display() {
        fill(165, 15, 15);
        rect(this.x, this.y, this.w, this.h);
    }
}

const demoBasePos = {
    x: 5,
    y: 5
};
const demoWaves = [new Wave([new Wolf(0, 0, 50, 50, 0.02, 50, demoBasePos), new Wolf(0, 450, 50, 50, 0.07, 50, demoBasePos), new Wolf(500, 150, 50, 50, 0.2, 50, demoBasePos)/*, new Wolf(300, 450, 50, 50, 0.8, 50, demoBasePos), new Wolf(550, 350, 50, 50, 0.2, 50, demoBasePos), new Wolf(100, 150, 50, 50, 2.2, 50, demoBasePos)*/], 20)];
/**
 * So the idea here is that Each possible combinations of settings (background, difficulties, enemies) is-a game. And a Game has-a array of waves that have-a set of enemies
 * A game also has-a an array of Tanks. This OOP Composition is no joke, not even to mention the inheritance going on.
 */
class Game {
    constructor(waves, map, base, difficulty) {
        this.waves = waves;
        this.map = map;
        this.collisionsMap = [];
        this.difficulty = difficulty;
        this.waveActive = false;
        this.money = 100;
        this.tanks = [];
        this.base = base;  
    }
    display() {
        fill(235);
        rect(0, height - 100, width, 100);
        fill(90);
        text("Base Health: " + (this.base.health / this.base.maxHealth) * 100 + "% Money: " + this.money, width / 2, height - 50);
    }
    createCollisionsMap() {
        for (let i = 0; i < this.map.length; i++) {
            this.collisionsMap.push([]);
            for (let j = 0; j < this.map[i].length; j++) {
                this.collisionsMap[i].push([]);
            }
        }
    }
    run() {
        // placeholder code to see where pathfinding is
        for (let r = 0; r < this.map.length; r++) {
            for (let c = 0; c < this.map[r].length; c++) {
                switch(this.map[c][r].type) {
                    case 0: // standard
                        fill(25, 195, 37);
                        break;
                    case 1: // sand
                        fill(225, 245, 200);
                        break;
                    case 2: // rocks
                        fill(189, 192, 200);
                        break;
                    case 3: // farmland
                        fill(225, 225, 20);
                        break;
                    case 4: // woods
                        fill(5, 135, 17);
                        break;
                }
                rect(r * 50, c * 50, 50, 50);
            }
        }
        fill(255);
        // for (let r = 0; r < this.map.length; r++) {
        //     for (let c = 0; c < this.map[r].length; c++) {
        //         pushStyle();
        //         textSize(12);
        //         fill(0)
        //         text("f:" + this.map[r][c].f, c * 50 + 25, r * 50 + 25);
        //         popStyle();
        //     }
        // }

        for (let i = 0; i < this.waves.enemies.length; i++) {
            let currEnemy = this.waves.enemies[i];
            if (currEnemy.health > 0) {
                currEnemy.display();
                currEnemy.update();
            } else {
                this.waves.enemies.splice(i, 1);
            }
            // this makes it so we have to check only the squares of the bullets for enemies collisions, rather than look for the entire board.
            
            if (this.collisionsMap.length > 0) {    
                let spot = this.collisionsMap[floor(currEnemy.x / 50)][floor(currEnemy.y / 50)];
                if (spot.length > 0) {

                } else {
                    this.collisionsMap[floor(currEnemy.x / 50)][floor(currEnemy.y / 50)].push(currEnemy);
                }
                
            } else {
                this.createCollisionsMap();
            }
        }

        

        for (let i = 0; i < playerTanks.length; i++) {
            let currTank = playerTanks[i];
            switch (currTank.layout) {
                case "movingCannon":
                    currTank.display();
                    currTank.update();
                    break;
                case "crossbow":
                    let myCrossbow = currTank;

                    // first find nearest enemy to attack
                    let closestEnemyDist = 9999;
                    let currEnemyDist = 99999;
                    let closestEnemy = null;
                    for (let i = 0; i < this.waves.enemies.length; i++) {
                        let currEnemy = this.waves.enemies[i];
                        currEnemyDist = dist(currEnemy.x, currEnemy.y, myCrossbow.x, myCrossbow.y);
                        if (currEnemyDist < closestEnemyDist) {
                            closestEnemy = currEnemy;
                            closestEnemyDist = currEnemyDist;
                        }
                    }
                    // now set out enemy to this enemy
                    if (closestEnemy !== null) {
                        myCrossbow.enemy = closestEnemy;
                    }


                    myCrossbow.display();
                    if (myCrossbow.arrows.length > 0) {
                        for (let i = 0; i < myCrossbow.arrows.length; i++) {
                            let currArrow = myCrossbow.arrows[i];
                            let actualArrowX = myCrossbow.x + (currArrow.x * cos(myCrossbow.theta));
                            let actualArrowY = myCrossbow.y + (currArrow.x * sin(myCrossbow.theta));
                            if (actualArrowX < 0 || actualArrowX > width || actualArrowY < 0 || actualArrowY > height) {
                                myCrossbow.arrows.splice(i, 1);
                                continue;
                            }
                            if (this.collisionsMap.length > 0) {
                                let enemiesInSquare = this.collisionsMap[floor(actualArrowX / 50)][floor(actualArrowY / 50)];
                                //println(enemiesInSquare);
                                for (let i = 0; i < enemiesInSquare.length; i++) {

                                    let currentEnemy = enemiesInSquare[i];
                                    println(currentEnemy.x + " h: " + currentEnemy.health);
                                    if (mouseToRectCollide(actualArrowX, actualArrowY, currentEnemy)) {
                                        fill(255, 0, 0, 10);
                                        rect(0, 0, width, height);
                                        if (myCrossbow.arrows.length > 2) {
                                            // I learned this trick from judging Rashire37's entry. This allows deletion in constant time, whereas splice does not.
                                            let temp = currArrow;
                                            myCrossbow.arrows[i] = myCrossbow.arrows[myCrossbow.arrows.length - 1];
                                            myCrossbow.arrows[myCrossbow.arrows.length - 1] = temp;
                                            myCrossbow.arrows.pop();
                                            currentEnemy.health -= 15;
                                        } else {
                                            myCrossbow.arrows.splice(i, 1);
                                            currentEnemy.health -= 15;
                                        }
                                    }                   
                                    println(currentEnemy.health);
                                }
                            }
                            
                        }
                    }
                    break;
            }
        } 

        this.base.display();

        component.display();
        component.update();


    }
}
const demoBase = new Base(250, 250, 50, 50, 100);
const demoGame = new Game(demoWaves[0], map, demoBase, 2);

function game() {
	scene = "game";
    // change to softer gradient
	background(140, 255, 50);


    demoGame.display();
    demoGame.run();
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
	background(0);
    fill(255);
    text("Click screen to play :D \n Still very much a WIP", width / 2, height / 2);
    if (clicked) {
        scene = "game";
    }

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