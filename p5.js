let title;
let grindSound;
let dingSound;
let victorySound;
let explodeSound;
//why cant music just play automatically >:(
//also thank you to my roommate for making the music for me, thanks nate <3
let menuMusic;
let gameMusic;
let openSound;
let closedSound;
let menuMusicEnabled = false;
//
let play;
let character;
let pushbox;
let resetbutton;
let plate;
//
let level1;
let level2;
let levelCompleteOverlay;
let nextButton;
let yourewinner;
let explode;
let levelOneComplete = false;
let levelTwoComplete = false;
let explodeFinished = false;
let creditsY = -160;
const CREDITS = [
    "CREDITS",
    "",
    "very epic game by me (Linus)",
    "very epic music by nate (cool guy)",
    "filler words filler words",
    "electric boogaloo",
    "Credits by Linus",
    "Everything else also by me",
    "filler filler",
    "this was a pretty sweet class",
    "more credits",
    "i want it to feel like the start of star wars",
    "",
    "CREDITS"
];
//starting points reference
const CHARACTER_START_X = 100;
const CHARACTER_START_Y = 100;
const PUSHBOX_START_X = 300;
const PUSHBOX_START_Y = 300;
//
let characterX = CHARACTER_START_X;
let characterY = CHARACTER_START_Y;
let pushboxX = PUSHBOX_START_X;
let pushboxY = PUSHBOX_START_Y;
//hitbox dimensions below
const CHARACTER_WIDTH = 68;
const CHARACTER_HEIGHT = 110;
const PUSHBOX_SIZE = 120;
//level1 win condition
const PLATE_X = 290;
const PLATE_Y = 430;
const PLATE_SIZE = 150;
//level2 win condition
const LEVEL_TWO_PLATE_X = 500;
const LEVEL_TWO_PLATE_Y = 500;
//
const RESET_BUTTON_X = 585;
const RESET_BUTTON_Y = 100;
const RESET_BUTTON_SIZE = 120;
//
const WINNER_X = 0;
const WINNER_Y = 0;
//
const NEXT_BUTTON_X = 340;
const NEXT_BUTTON_Y = 400;
const NEXT_BUTTON_SIZE = 120;
const SOUND_BUTTON_X = 720;
const SOUND_BUTTON_Y = 20;
const SOUND_BUTTON_SIZE = 60;
let playScale = 1;
let nextScale = 1;
let stars = [];//square brackets for "groups"
let screen = "menu";





function draw() {
    if (screen === "menu") {
    if (menuMusicEnabled && !menuMusic.isPlaying()) menuMusic.loop();
    if (!menuMusicEnabled && menuMusic.isPlaying()) menuMusic.stop();
    background(0);
    drawStars();
    //minecraft splash text affect
    let hovering = abs(mouseX - 390) < 115 && abs(mouseY - 500) < 50;
    playScale = lerp(playScale, hovering ? 1.12 : 1, 0.15);//lerp is genuinely the best name
    push();
    translate(378, 332);//translates anchor point
    rotate(sin(frameCount * 0.03) * 0.04);
    scale(1 + sin(frameCount * 0.04) * 0.04);
    image(title, -278, -132, 556, 264);//negatives to move anchor to middle
    pop();
    push();
    imageMode(CENTER);
    image(play, 390, 500, 230 * playScale, 100 * playScale);
    pop();
    //sound button
    image(
        menuMusicEnabled ? openSound : closedSound, 675, 10, 150, 150);
    drawMouseCoordinates();





    //split between menu and level 1
    } else if (screen === "levelone") {
        background(0);
        drawMouseCoordinates();
        drawStars();
    if (!levelOneComplete) {
        moveCharacter();
        grindCharacter();
        resetGameIfOnButton();

        const pushboxOnPlate =
            pushboxX >= PLATE_X &&
            pushboxY >= PLATE_Y &&
            pushboxX + PUSHBOX_SIZE <= PLATE_X + PLATE_SIZE &&
            pushboxY + PUSHBOX_SIZE <= PLATE_Y + PLATE_SIZE;
        if (pushboxOnPlate) {
            levelOneComplete = true;
            if (grindSound.isPlaying()) grindSound.stop();
            if (gameMusic.isPlaying()) gameMusic.stop();
            victorySound.play();
        }
    }

        fill(50);
        noStroke();
        square(75, 75, 650);
        image(level1, 300, 100, 150, 150);
        //plate
        image(plate, PLATE_X, PLATE_Y, PLATE_SIZE, PLATE_SIZE);
        //reset button
        image(resetbutton, RESET_BUTTON_X, RESET_BUTTON_Y, RESET_BUTTON_SIZE, RESET_BUTTON_SIZE);
        //below is character and box interaction
        image(character, characterX, characterY, CHARACTER_WIDTH, CHARACTER_HEIGHT);
        image(pushbox, pushboxX, pushboxY, PUSHBOX_SIZE, PUSHBOX_SIZE);
        drawBorder();
        //below is the complete screen for level 1 and the next button
        if (levelOneComplete) {
            image(levelCompleteOverlay, 100, 80, 600, 600);
            let hoveringNext = isHoveringNextButton();
            nextScale = lerp(nextScale, hoveringNext ? 1.12 : 1, 0.15);//i love lerp
            push();
            imageMode(CENTER);
            image(
                nextButton,
                NEXT_BUTTON_X + NEXT_BUTTON_SIZE / 2,
                NEXT_BUTTON_Y + NEXT_BUTTON_SIZE / 2,
                NEXT_BUTTON_SIZE * nextScale,
                NEXT_BUTTON_SIZE * nextScale
            );
            pop();
        }




        //transition to level 2
    } else if (screen === "leveltwo") {
        background(0);
        drawStars();
        if (!levelTwoComplete) {
            moveCharacter();
            grindCharacter();
            resetGameIfOnButton();

            const pushboxOnPlate =
                pushboxX >= LEVEL_TWO_PLATE_X &&
                pushboxY >= LEVEL_TWO_PLATE_Y &&
                pushboxX + PUSHBOX_SIZE <= LEVEL_TWO_PLATE_X + PLATE_SIZE &&
                pushboxY + PUSHBOX_SIZE <= LEVEL_TWO_PLATE_Y + PLATE_SIZE;
            if (pushboxOnPlate) {
                levelTwoComplete = true;
                if (grindSound.isPlaying()) grindSound.stop();
                if (gameMusic.isPlaying()) gameMusic.stop();
                victorySound.play();
            }
        }
        fill(50);
        noStroke();
        square(75, 75, 650);
        image(level2, 300, 100, 150, 150);
        image(plate, LEVEL_TWO_PLATE_X, LEVEL_TWO_PLATE_Y, PLATE_SIZE, PLATE_SIZE);
        image(resetbutton, RESET_BUTTON_X, RESET_BUTTON_Y, RESET_BUTTON_SIZE, RESET_BUTTON_SIZE);
        image(character, characterX, characterY, CHARACTER_WIDTH, CHARACTER_HEIGHT);
        image(pushbox, pushboxX, pushboxY, PUSHBOX_SIZE, PUSHBOX_SIZE);
        drawBorder();
        if (levelTwoComplete) {
            image(levelCompleteOverlay, 100, 80, 600, 600);
            let hoveringNext = isHoveringNextButton();
            nextScale = lerp(nextScale, hoveringNext ? 1.12 : 1, 0.15);
            push();
            imageMode(CENTER);
            image(
                nextButton,
                NEXT_BUTTON_X + NEXT_BUTTON_SIZE / 2,
                NEXT_BUTTON_Y + NEXT_BUTTON_SIZE / 2,
                NEXT_BUTTON_SIZE * nextScale,
                NEXT_BUTTON_SIZE * nextScale
            );
            pop();
        }




//its almost over...
    } else if (screen === "gameend") {
        background(0);
        image(yourewinner, WINNER_X, WINNER_Y, 800, 800);
        image(explode, 0, 0, 800, 800);
        if (!explodeFinished && explode.getCurrentFrame() >= explode.numFrames() - 10) {
            explode.pause();
            explodeFinished = true;
        }
        if (explodeFinished) {
            creditsY += 8;
            fill(255);
            textAlign(CENTER, CENTER);
            textSize(22);
            for (let i = 0; i < CREDITS.length; i++) {
                text(CREDITS[i], width / 2, creditsY + i * 36);
            }
        }
    }}



    

function setup() {
    createCanvas(800, 800);
    title = loadImage("assets/menutitle.png")
    play = loadImage("assets/menuplay.png")
    character = loadImage("assets/push.png")
    pushbox = loadImage("assets/pushbox.png")
    resetbutton = loadImage("assets/resetbutton.png")
    plate = loadImage("assets/plate.png")
    level1 = loadImage("assets/level1.png")
    level2 = loadImage("assets/level2.png")
    levelCompleteOverlay = loadImage("assets/levelcomplete.png")
    nextButton = loadImage("assets/next.png")
    explode.pause();
    explode.setFrame(0);
    openSound = loadImage("assets/opensound.png")
    closedSound = loadImage("assets/closedsound.png")
    //star bs 
    for (let i = 0; i < 200; i++) { //i < (number) is amount of stars
    stars.push({
        x: random(width),
        y: random(height),
        size: random(1, 3),
        speed: random(0.02, 0.06),
        phase: random()
    });
}
}
//preloading sounds
function preload() {
    grindSound = loadSound("assets/grind.mp3");
    dingSound = loadSound("assets/ding.mp3");
    victorySound = loadSound("assets/victory.mp3");
    explodeSound = loadSound("assets/explodesound.mp3");
    menuMusic = loadSound("assets/menumusic.mp3");
    gameMusic = loadSound("assets/gamemusic.mp3");
    yourewinner = loadImage("assets/yourewinner.png");
    explode = loadImage("assets/explode.gif");
}

function grindCharacter() {
    let directionHeld =
        keyIsDown(LEFT_ARROW) ||
        keyIsDown(RIGHT_ARROW) ||
        keyIsDown(UP_ARROW) ||
        keyIsDown(DOWN_ARROW);

    if (directionHeld && !grindSound.isPlaying()) {
        grindSound.setVolume(0.5);
        grindSound.rate();
        grindSound.loop();
    } else if (!directionHeld && grindSound.isPlaying()) {
        grindSound.stop();
    }
}
//used to be character movement, is now movement and interaction between box and character
function moveCharacter() {
    let dx = (keyIsDown(RIGHT_ARROW) ? 2 : 0) - (keyIsDown(LEFT_ARROW) ? 2 : 0); //horizontal
    let dy = (keyIsDown(DOWN_ARROW) ? 2 : 0) - (keyIsDown(UP_ARROW) ? 2 : 0); //vertical

    moveCharacterAxis(dx, 0);
    moveCharacterAxis(0, dy);
}

function moveCharacterAxis(dx, dy) {
    let nextCharacterX = constrain(characterX + dx, 79, 653);
    let nextCharacterY = constrain(characterY + dy, 79, 611);
    dx = nextCharacterX - characterX;
    dy = nextCharacterY - characterY;

    if (dx === 0 && dy === 0) return;

    if (
        rectanglesOverlap( //below is the actual "collision"
            nextCharacterX, nextCharacterY, CHARACTER_WIDTH, CHARACTER_HEIGHT,
            pushboxX, pushboxY, PUSHBOX_SIZE, PUSHBOX_SIZE
        )
    ) {
        //i understand why this wasn't taught in class yet
        let pushX = 0;
        let pushY = 0;
        if (dx > 0) pushX = nextCharacterX + CHARACTER_WIDTH - pushboxX;
        if (dx < 0) pushX = nextCharacterX - (pushboxX + PUSHBOX_SIZE);
        if (dy > 0) pushY = nextCharacterY + CHARACTER_HEIGHT - pushboxY;
        if (dy < 0) pushY = nextCharacterY - (pushboxY + PUSHBOX_SIZE);

        let nextPushboxX = pushboxX + pushX;
        let nextPushboxY = pushboxY + pushY;
        if (
            nextPushboxX < 79 || nextPushboxX > 601 ||
            nextPushboxY < 79 || nextPushboxY > 601
        ) return;

        pushboxX = nextPushboxX;
        pushboxY = nextPushboxY;
    }

    characterX = nextCharacterX;
    characterY = nextCharacterY;
}

function rectanglesOverlap(ax, ay, aw, ah, bx, by, bw, bh) { //genuinely some bs dude | this is checking overlap using rectangular hitboxes
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}
//
function drawMouseCoordinates() {
    fill(300);
    noStroke();
    textSize(12);
    text("x: " + round(mouseX) + ", y: " + round(mouseY), 10, 20);
}

function drawStars() {
    noStroke();
    for (let star of stars) {
        let alpha = map(sin(frameCount * star.speed + star.phase), -1, 1, 30, 255);
        fill(255, alpha);
        circle(star.x, star.y, star.size);
    }
}
//menu to game click
function mousePressed() {
    if (screen === "menu" && isHoveringSoundButton()) {
        menuMusicEnabled = !menuMusicEnabled;
        if (menuMusicEnabled) {
            userStartAudio();
            if (!menuMusic.isPlaying()) menuMusic.loop();
        } else if (menuMusic.isPlaying()) {
            menuMusic.stop();
        }
    } else if (
        screen === "menu" &&
        abs(mouseX - 390) < 115 * playScale &&
        abs(mouseY - 500) < 50 * playScale
    ) {
        if (menuMusic.isPlaying()) menuMusic.stop();
        userStartAudio();
        if (!gameMusic.isPlaying()) gameMusic.loop();
        screen = "levelone";
    } else if (screen === "levelone" && levelOneComplete && isHoveringNextButton()) {
        characterX = CHARACTER_START_X;
        characterY = CHARACTER_START_Y;
        pushboxX = PUSHBOX_START_X;
        pushboxY = PUSHBOX_START_Y;
        userStartAudio();
        if (!gameMusic.isPlaying()) gameMusic.loop();
        screen = "leveltwo";
    } else if (screen === "leveltwo" && levelTwoComplete && isHoveringNextButton()) {
        userStartAudio();
        explode.setFrame(0);
        explode.play();
        explodeSound.play();
        explodeFinished = false;
        creditsY = -160;
        screen = "gameend";
    }
}

function isHoveringSoundButton() {
    return (
        mouseX >= SOUND_BUTTON_X &&
        mouseX <= SOUND_BUTTON_X + SOUND_BUTTON_SIZE &&
        mouseY >= SOUND_BUTTON_Y &&
        mouseY <= SOUND_BUTTON_Y + SOUND_BUTTON_SIZE
    );
}

function isHoveringNextButton() {
    return (
        abs(mouseX - (NEXT_BUTTON_X + NEXT_BUTTON_SIZE / 2)) < NEXT_BUTTON_SIZE / 2 &&
        abs(mouseY - (NEXT_BUTTON_Y + NEXT_BUTTON_SIZE / 2)) < NEXT_BUTTON_SIZE / 3.3
    );
}

function drawBorder() {
    push();
    noFill();
    stroke(25);
    strokeWeight(8);
    rect(75, 75, 650, 650);
    pop();
}
function resetGameIfOnButton() {
    let characterOnResetButton = rectanglesOverlap(
        characterX, characterY, CHARACTER_WIDTH, CHARACTER_HEIGHT,
        RESET_BUTTON_X, RESET_BUTTON_Y, RESET_BUTTON_SIZE, RESET_BUTTON_SIZE
    );

    if (characterOnResetButton) {
        dingSound.rate(1.5);
        dingSound.play();
        characterX = CHARACTER_START_X;
        characterY = CHARACTER_START_Y;
        pushboxX = PUSHBOX_START_X;
        pushboxY = PUSHBOX_START_Y;
    }
}

//this took about 14 hours of my life