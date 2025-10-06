var rngMotd = Math.floor(Math.random() * 38) + 1;

const date = new Date();
const month = date.getMonth();
const day = date.getDate();

const arlebday = new Date(1990, 6, 22);
const dracobday = new Date(1990, 7, 2);
const schezobday = new Date(1990, 2, 16);
const ruluebday = new Date(1990, 1, 24);
const gumibday = new Date(2009, 5, 26);

if (date.getMonth() === arlebday.getMonth() && date.getDate() === arlebday.getDate()) {
    document.getElementById("motd").innerHTML = "HAPPY BIRTHDAY ARLE NADJA!!!"
    document.getElementById("homeimg").src="img/eventimages/arle.png";
    document.getElementById("motd").className = "rainbowanim";
} 
else if (date.getMonth() === dracobday.getMonth() && date.getDate() === dracobday.getDate()) {
    document.getElementById("motd").innerHTML = "HAPPY BIRTHDAY DRACO CENTAUROS!!!";
    document.getElementById("homeimg").src="img/eventimages/draco.png";
    document.getElementById("motd").className = "rainbowanim";
} 
else if (date.getMonth() === schezobday.getMonth() && date.getDate() === schezobday.getDate()) {
    document.getElementById("motd").innerHTML = "HAPPY BIRTHDAY SCHEZO WEGEY!!!";
    document.getElementById("homeimg").src="img/eventimages/schezo.png";
    document.getElementById("motd").className = "rainbowanim";
}
else if (date.getMonth() === ruluebday.getMonth() && date.getDate() === ruluebday.getDate()) {
    document.getElementById("motd").innerHTML = "HAPPY BIRTHDAY RULUE!!!";
    document.getElementById("homeimg").src="img/eventimages/rulue.png";
    document.getElementById("motd").className = "rainbowanim";
} 
else if (date.getMonth() === gumibday.getMonth() && date.getDate() === gumibday.getDate()) {
    console.log("it worked");
    document.getElementById("motd").innerHTML = "HAPPY BIRTHDAY GUMI!!!";
    document.getElementById("homeimg").src="img/eventimages/gumi.png";
    document.getElementById("motd").className = "rainbowanim";
}
else {
    if  (rngMotd == 1) {
        document.getElementById("motd").innerHTML = "MOTD!"
    } else if (rngMotd == 2) {
        document.getElementById("motd").innerHTML = "GRAPHICS.COM: 19,742 BYTES"
    } else if (rngMotd == 3) {
        document.getElementById("motd").innerHTML = "Resonate with joy!"
    } else if (rngMotd == 4) {
        document.getElementById("motd").innerHTML = "This is the life..."
    } else if (rngMotd == 5) {
        document.getElementById("motd").innerHTML = "Oh yeah... (yeah) (yeah)"
    } else if (rngMotd == 6) {
        document.getElementById("motd").innerHTML = "So long..."
    } else if (rngMotd == 7) {
        document.getElementById("motd").innerHTML = "Matriculate, move through the cracks! (Through the cracks!)"
    } else if (rngMotd == 8) {
        document.getElementById("motd").innerHTML = "This is as far as it goes, for now."
    } else if (rngMotd == 9) {
        document.getElementById("motd").innerHTML = "Gashow! Gashow!"
    } else if (rngMotd == 10) {
        document.getElementById("motd").innerHTML = "Longing is a mysterious thing."
    } else if (rngMotd == 11) {
        document.getElementById("motd").innerHTML = "Happy New Year 1999!"
    } else if (rngMotd == 12) {
        document.getElementById("motd").innerHTML = "It feels like solar winds, and solar chimes."
    } else if (rngMotd == 13) {
        document.getElementById("motd").innerHTML = "Imakuni?"
    } else if (rngMotd == 14) {
        document.getElementById("motd").innerHTML = "Playback Recording"
    } else if (rngMotd == 15) {
        document.getElementById("motd").innerHTML = "IT WILL STICK TO YOU LIKE GLUE / IT WILL MODIFY RAM TOO / SEND IN THE CLONER!"
    } else if (rngMotd == 16) {
        document.getElementById("motd").innerHTML = "Cheri, il n'y a pas de vacances sans toi..."
    } else if (rngMotd == 17) {
        document.getElementById("motd").innerHTML = "Bite the hand, if you still have the teeth."
    } else if (rngMotd == 18) {
        document.getElementById("motd").innerHTML = "Yatta! Yatta!"
    } else if (rngMotd == 19) {
        document.getElementById("motd").innerHTML = "DaikoNET is RUMBLE PAK compatible. Please insert your RUMBLE PAK to continue."
    } else if (rngMotd == 20) {
        document.getElementById("motd").innerHTML = "Everyone wants a little break."
    } else if (rngMotd == 21) {
        document.getElementById("motd").innerHTML = "No Shirt -- No Shoes -- No Worries"
    } else if (rngMotd == 22) {
        document.getElementById("motd").innerHTML = "You dig a hole in the ground... You bury the bones."
    } else if (rngMotd == 23) {
        document.getElementById("motd").innerHTML = "WORM BAGGED"
    } else if (rngMotd == 24) {
        document.getElementById("motd").innerHTML = "It sounds like two brothers, chasing glass frogs in the sun."
    } else if (rngMotd == 25) {
        document.getElementById("motd").innerHTML = "I watch the colored animals across the floor."
    } else if (rngMotd == 26) {
        document.getElementById("motd").innerHTML = "Veramocor!"
    } else if (rngMotd == 27) {
        document.getElementById("motd").innerHTML = "Reverts to Yakra!!"
    } else if (rngMotd == 28) {
        document.getElementById("motd").innerHTML = "Echo, echo, echo, down the wire..."
    } else if (rngMotd == 29) {
        document.getElementById("motd").innerHTML = "<>< lvl?"
    } else if (rngMotd == 30) {
        document.getElementById("motd").innerHTML = "Don'een!"
    } else if (rngMotd == 31) {
        document.getElementById("motd").innerHTML = "In Lunacy, the Savage Dream."
    } else if (rngMotd == 32) {
        document.getElementById("motd").innerHTML = "I'm Bellock - respect me!"
    } else if (rngMotd == 33) {
        document.getElementById("motd").innerHTML = "King of Darkness, who shines like gold upon the Sea of Chaos, I call upon thee and swear myself to thee..."
    } else if (rngMotd == 34) {
        document.getElementById("motd").innerHTML = "( °д°) Even on NeoCities, FOE! (°д° )"
    } else if (rngMotd == 35) {
        document.getElementById("motd").innerHTML = "ｳｯｰｳｯｰｳﾏｳﾏ(ﾟ∀ﾟ)"
    } else if (rngMotd == 36) {
        document.getElementById("motd").innerHTML = "THIS WEBSITE IS EXCLUSIVE TO THE SHOW."
    } else if (rngMotd == 37) {
        document.getElementById("motd").innerHTML = "The RAM HEADS are artifacts of a more civilized time..."
    } else if (rngMotd == 38) {
        document.getElementById("motd").innerHTML = "Everybody dances, or nobody dances!"
    }
    
    console.log(rngMotd);

}


