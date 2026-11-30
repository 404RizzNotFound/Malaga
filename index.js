
// Hent elementerne fra HTML

const intro = document.getElementById("intro");
const videoScreen = document.getElementById("video-screen");
const orderScreen = document.getElementById("order-screen");
const video = document.getElementById("video");
const soundButton = document.getElementById("sound-button");
const playButton = document.getElementById("play-button");


// Funktion til at vise Instagram-profilerne

function showOrders() {
    intro.hidden = true;
    videoScreen.hidden = true;
    orderScreen.hidden = false;
}


// TRIN 1: Vis Upsi i 1,5 sekund

setTimeout(() => {

    intro.hidden = true;
    videoScreen.hidden = false;

    // TRIN 2: Start videoen automatisk

    video.play().catch(() => {
        soundButton.hidden = true;
        playButton.hidden = false;
    });

}, 1500);


// Gør det muligt at slå lyden til

soundButton.addEventListener("click", () => {
    video.muted = false;
    soundButton.hidden = true;
});


// Manuel afspilning, hvis autoplay bliver blokeret

playButton.addEventListener("click", async () => {
    video.muted = false;

    try {
        await video.play();
        playButton.hidden = true;
    } catch {
        showOrders();
    }
});


// TRIN 3: Vis Instagram, når videoen er færdig

video.addEventListener("ended", showOrders);


// Vis Instagram, hvis videoen ikke kan afspilles

video.addEventListener("error", showOrders);
