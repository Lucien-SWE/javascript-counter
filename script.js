const btn = document.getElementById("button");
const txt = document.getElementById("text");
const specialTxt = document.getElementById("special-text");

let counter = 0;
let special1 = false;



btn.addEventListener("click", function () {
    counter++
    txt.innerHTML = "Button has been clicked " + counter + " times!"

    if (counter >= 10) {
        special1 = true
    };

    if (special1 == true) {
        specialTxt.style.display = "block"
        specialTxt.style.opacity = 1;

        setTimeout(() => {
            specialTxt.style.opacity = 0;
        }, 300);

        specialTxt.addEventListener("transitionend", function() {
            specialTxt.style.display = "none"
        });
    };
});

