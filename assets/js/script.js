let currentDiapoIndex = 0;
const diapos = document.querySelectorAll(".diapo");
// première image


document.querySelector('.precedent').addEventListener('click',() => {
    showDiapo(currentDiapoIndex = currentDiapoIndex - 1);
    // showDiapo(--currentDiapoIndex);
})

document.querySelector('.suivant').addEventListener('click',() => {
    showDiapo(currentDiapoIndex = currentDiapoIndex + 1);
    // showDiapo(++currentDiapoIndex);
})

function showDiapo(nb){
    diapos.forEach(
        (diapo) => {diapo.style.display = "none"}
    );

    if (nb >= diapos.length){
        currentDiapoIndex = 0;
    }  else if (nb < 0){
        currentDiapoIndex = diapos.length -1;
    };
    diapos[currentDiapoIndex].style.display ="block"

    console.log("currentDiapoIndex passé en paramètre de showDiapo : " + nb);
    console.log("currentDiapoIndex = " + currentDiapoIndex);
};

showDiapo(currentDiapoIndex);

