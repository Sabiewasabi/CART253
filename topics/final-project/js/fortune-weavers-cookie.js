//Fortunne Weaver's Cookie

//Author: SABRINA RATH

//Description: This project simulats receiving the special message inside a fortune cookie.Instead of the secret message containing the standard generic and boring messages, these cookie will be sure to contain something that will definetely make you smile.

//The experience is controlled via mouse clicks on the fortune cookie to crack it open and receive your special message.Click it again and receive another fortune.

//Would you like another cookie ? Well then, another fortune awaits you.

//Variables

//All my image varaibles to cycle through each fortune cookie state (full cookie to slowly cracking and then splitting into two halves revealing the message on the paper)
let fullCookie;
let cookieCrack1;
let cookieCrack2;
let cookieCrack3;
let halfLeft;
let halfRight;
let paperImg;

//Cookie size variable
let cookieSize = 880;
let cookieHeight;

//Sound variables

//When cookie cracks, play sound
let crackSound;
//Chime sound when message is revealed
let chimeSound;
//Checks if sound has already been played
let chimePlayed = false;
//Background music
let bgMusic;

//Has music playing or no
let musicHasStarted = false;

//Variables to track if cookie has been clicked to start animation

//Cookie clicked = start animation
let hasStarted = false;
//Tracks time from when the cookie has been clicked on
let startTime = 0;

//Keeps track of which fortune is currently on screen
let currentFortune = 0;

//Language tracking : English, Chinese, and Japanese
let languages = ['EN', '中文', '日本語'];
let currentLang = 0;

//Variable for my JSON file of fortunes and languages
let fortunes = [];

//Pastel color palette variable for my background (pink, blue , mint, lavender,and peach)
let pastelColors = ["#FFD6E8", "#C3E2FF", "#D4F5E9", "#E6D6FF", "#FFE5CC"];

//Tracks current background palette color
let currentBgColor = 0;

//Tracks whether we are on the start screen or the cookie screen
let screenState = "start";

//Async because I am loading images and sounds
async function setup() {
    //Creating a canvas of 600x600 pixels
    createCanvas(600, 600);

    //Ensure the very center of my images is the point of origin
    imageMode(CENTER);

    //Canter the text
    rectMode(CENTER);

    //Align the text to the center of the canvas
    textAlign(CENTER, CENTER);

    //A font that can easily read Chinese and Japanese characters. I just googled online what would be the best font or a font that can read these characters.
    textFont('Noto Sans JP, Noto Sans SC, sans-serif')

    //Load all images and sound (sounds will be added later)
    fullCookie = await loadImage("./assets/images/full-cookie.png");
    cookieHeight = cookieSize * (fullCookie.height / fullCookie.width);
    cookieCrack1 = await loadImage("./assets/images/cracked-cookie1.png");
    cookieCrack2 = await loadImage("./assets/images/cracked-cookie2.png");
    cookieCrack3 = await loadImage("./assets/images/cracked-cookie3.png");
    halfLeft = await loadImage("./assets/images/half-left.png");
    halfRight = await loadImage("./assets/images/half-right.png");
    paperImg = await loadImage("./assets/images/paper.png");

    //Loading sound files
    chimeSound = await loadSound("./assets/sounds/chime.mp3");
    bgMusic = await loadSound("./assets/sounds/bgmusic.mp3");

    //Load JSON file
    fortunes = await loadJSON("./assets/fortunes.json")
    //Convert the loaded JSON object into a proper list so fortunes.length works
    fortunes = Object.values(fortunes)

    //Dont want the background music to be too loud
    if (screenState === "start") {
        bgMusic.amp(0.3);
        //Loop the background music
        bgMusic.play();
        //Loop the background music
        bgMusic.loop();
    }
}

function draw() {
    //Draw checkerboard background
    drawCheckerBoard();

    //Show the start screen first 
    if (screenState === "start") {
        //Draw title card in the middle of the canvas
        push();
        fill("#fFFDF6");
        stroke("#fdc6de");
        strokeWeight(5);
        rect(300, 300, 400, 250, 25);
        pop();

        //Title text
        fill("#1b191d");
        textSize(30);
        text("Fortune Weaver's Cookie", 300, 250);

        //Dev name
        textSize(15);
        text("by Sabrina Rath", 300, 280);

        //Subtitle text
        textSize(15);
        fill("#1b191d");
        text("A fortune cookie awaits you...", 300, 320);

        //Start button
        fill("#ffd3e6");
        stroke("#fdc6de");
        strokeWeight(3);
        rect(300, 375, 150, 50, 20);

        //Start button label
        fill("#1b191d");
        stroke("#fFFDF6");
        strokeWeight(2);
        textSize(20);
        text("START", 300, 375);

        //Stop the draw function here until user clicks on START
        return;
    }

    //Before receiving a click, draw full uncracked fortune cookie at the very center of the canvas
    if (hasStarted === false) {
        //Smoothly floats up and down
        let floatY = -sin(millis() / 400) * 10;
        image(fullCookie, 300, 300 + floatY, cookieSize, cookieHeight);
    } else {

        //Count how many seconds have passed since the last click in milliseconds
        let seconds = (millis() - startTime) / 1000; //1 second

        //Wiggle/shake variable for the fortune cookie
        if (seconds < 2) {
            let shakeX = random(-4, 2);
            let shakeY = random(-2, 1);

            //Wiggle/shake animation  and crack the cookie for a few seconds
            let currentImg = fullCookie;
            if (seconds < 0.5) {
                currentImg = fullCookie;
            } else if (seconds < 1) {
                currentImg = cookieCrack1;
            } else if (seconds < 1.5) {
                currentImg = cookieCrack2;
            } else {
                currentImg = cookieCrack3;
            }

            //Draw images with the random wiggle/shake at the very center of the canvas
            image(currentImg, 300 + shakeX, 300 + shakeY, cookieSize, cookieHeight); //Last two parameters is for how wide and tall I want to draw my fortune cookie

            //Split open the fortune cookie and reveal the paper and fortune message after 2 seconds
        } else {

            //Play the chime sound once per fortune
            if (chimePlayed === false) {
                if (chimeSound) {
                    chimeSound.amp(0.5);
                    chimeSound.play();
                }
                chimePlayed = true;
            }

            //Draw paper in the middle and keeping original paper image size
            let paperWidth = 1000;
            let paperHeight = paperWidth * (paperImg.height / paperImg.width);
            image(paperImg, 300, 300, paperWidth, paperHeight);


            //Display fortune in currently selected language mode
            let message = fortunes[currentFortune][currentLang] || fortunes[currentFortune] //Reverts back to English if translation for other languages have not been added yet (which I havent gotten to)

            //Draw the fortune text centered on the paper
            //Text color
            fill("#1b191d");
            noStroke();
            textSize(17);

            //The Chineses and Japanese characters aren't fitting into the paper image so I went to check the reference page on p5.js for text() and found that I can use textWrap() to wrap the text and make it fit

            //Wrap  by words for English and by chracters for Chinese and Japnese
            if (currentLang === 0) {
                textWrap(WORD);
            } else {
                textWrap(CHAR);
            }

            text(message, 300, 300, 250, 80);

            //Draw the left and right halves of the fortune cookie on each side
            image(halfLeft, 110, 300, cookieSize, cookieHeight);
            image(halfRight, 410, 265, cookieSize, cookieHeight);

            //Write "Would you like another fortune cookie?" on top op the cracked one
            fill("#1b191d");
            strokeWeight(3);
            stroke("#FFFDF6")
            textSize(25);
            text("Would you like another fortune cookie?", 300, 80);
            text("Click it again!", 300, 110);

        }
    }

    for (let counter = 0; counter < 3; counter++) {
        //Draws and spaces my buttons evenly at the button of the canvas
        let buttonX = 210 + counter * 90;
        stroke("#ffd3e6");
        strokeWeight(2)
        //Selected button color and default color state
        if (counter === currentLang) {
            fill("#ffd3e6");
        } else {
            fill("#FFFDF6");
        }
        //Draw rounded buttons
        rect(buttonX, 555, 80, 30, 15);

        //Language label for buttons
        noStroke();
        fill("#1b191d");
        textSize(15);
        text(languages[counter], buttonX, 555);
    }
}

function mousePressed() {
    //Checks if one of the language buttons have been selected 
    for (let counter = 0; counter < 3; counter++) {
        //From the first button, move the next ones by 90 px
        let buttonX = 210 + counter * 90;

        //When button is clicked, change the language to the desired one and return to avoid cracking the cookie when clicking on the buttons
        if (dist(mouseX, mouseY, buttonX, 555) < 40) {
            currentLang = counter;
            return;
        }
    }

    //Only crack the cookie when you click on it and not anywhere else on the canvas or the browser page
    if (dist(mouseX, mouseY, 300, 300) < 150) {

        //Unlock browser audio on the very first click anywhere on the page, referenced from the p5.js page
        userStartAudio();

        //Reset the chime so it can play again after every cookie crack
        chimePlayed = false;

        //MOve to the fortune cookie screen when START button is clicked
        screenState = "game";

        //Randomly choose a fortune and passtel color every time you click again
        currentFortune = floor(random(fortunes.length));

        //Change to the next color in the list
        currentBgColor = currentBgColor + 1;

        //Loop back to the first color of the list when we reach the end of it
        if (currentBgColor >= pastelColors.length) {
            currentBgColor = 0;
        }

        hasStarted = true;
        //Tracks the time since the sketch has begun
        startTime = millis();
    }
}

//Draw checkered background
function drawCheckerBoard() {
    //Draw squares from the corner of the canvas
    rectMode(CORNER);
    noStroke();

    //Sizes of the suqares in the checkerboard background
    let squareSize = 50;
    //Starts with pink pastel color
    let isPastel = true;

    for (let y = 0; y < 600; y = y + squareSize) {
        for (let x = 0; x < 600; x = x + squareSize) {
            if (isPastel === true) {
                //Starts with pink 
                fill(pastelColors[currentBgColor]);
            } else {
                //Cream color for the other squares
                fill("#FFFDF6");
            }
            rect(x, y, squareSize, squareSize);
            //Flips color for the next suqares
            isPastel = !isPastel;
        }
        //Flips color for the next row of squares
        isPastel = !isPastel
    }
    rectMode(CENTER);
}
