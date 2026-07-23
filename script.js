// Filter Menu

function filterSelection(category) {

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {

        if (category === "all") {
            card.style.display = "block";
        }
        else if (card.classList.contains(category)) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }

    });

}



let topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

};

// Scroll to Top

function topFunction() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}