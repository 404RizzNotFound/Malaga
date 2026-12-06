
// HENT ELEMENTER FRA HTML

const intro = document.getElementById("intro");
const orderScreen = document.getElementById("order-screen");


// VIS INTRO I 1,5 SEKUND

setTimeout(() => {

    // Start fade-out

    intro.classList.add("fade-out");


    // Vent 0,25 sekund

    setTimeout(() => {

        // Fjern intro

        intro.hidden = true;


        // Vis menukort

        orderScreen.hidden = false;

        window.scrollTo(0, 0);

    }, 250);

}, 1500);
