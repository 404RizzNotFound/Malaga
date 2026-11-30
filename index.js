
// HENT ELEMENTERNE FRA HTML

const intro = document.getElementById("intro");
const videoScreen = document.getElementById("video-screen");
const orderScreen = document.getElementById("order-screen");
const video = document.getElementById("video");
const soundButton = document.getElementById("sound-button");
const playButton = document.getElementById("play-button");


// FUNKTION TIL AT VISE MENUKORTET

function showOrders() {

    video.pause();

    intro.hidden = true;
    videoScreen.hidden = true;
    orderScreen.hidden = false;

    window.scrollTo(0, 0);

}


// TRIN 1: VIS INTRO I 1,5 SEKUND

setTimeout(() => {

    // Start fade-out

    intro.classList.add("fade-out");


    // Vent 0,25 sekund på animationen

    setTimeout(() => {

        intro.hidden = true;
        videoScreen.hidden = false;


        // Hvis videoen ikke kan indlæses

        if (video.error) {
            showOrders();
            return;
        }


        // TRIN 2: Start videoen automatisk

        video.play().catch(() => {

            if (!videoScreen.hidden) {
                soundButton.hidden = true;
                playButton.hidden = false;
            }

        });

    }, 250);

}, 1500);


// SLÅ LYDEN TIL

soundButton.addEventListener("click", () => {

    video.muted = false;
    soundButton.hidden = true;

    video.play().catch(() => {
        if (!videoScreen.hidden) {
            playButton.hidden = false;
        }
    });

});


// MANUEL AFSPILNING HVIS AUTOPLAY BLOKERES

playButton.addEventListener("click", async () => {

    video.muted = false;

    try {

        await video.play();

        playButton.hidden = true;
        soundButton.hidden = true;

    } catch {

        showOrders();

    }

});


// TRIN 3: VIS MENUKORTET NÅR VIDEOEN SLUTTER

video.addEventListener("ended", showOrders);


// VIS MENUKORTET HVIS VIDEOEN FEJLER

video.addEventListener("error", () => {

    if (!videoScreen.hidden) {
        showOrders();
    }

});
