const searchInput = document.getElementById("searchInput");
const carCards = document.querySelectorAll(".car-card");

searchInput.addEventListener("keyup", function () {
    const value = searchInput.value.toLowerCase();

    carCards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

const buttons = document.querySelectorAll(".car-card button");

buttons.forEach((button) => {
    button.addEventListener("click", function () {
        const card = button.parentElement;
        const carName = card.querySelector("h3").textContent;
        const carPrice = card.querySelector("p").textContent;

        window.open(
            "https://www.google.com/search?q=" + carName,
            "_blank"
        );
    });
});
const priceFilter = document.getElementById("priceFilter");

priceFilter.addEventListener("change", function () {
    const selectedPrice = priceFilter.value;

    carCards.forEach((card) => {
        const priceText = card.querySelector("p").textContent;
        const priceNumber = Number(priceText.replace("$", "").replace(",", ""));

        if (selectedPrice === "all" || priceNumber < Number(selectedPrice)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach((button)=>{
    button.addEventListener("click",function(){
        button.classList.toggle("active");

        if(button.classList.contains("active")){
            button.textContent="❤️ Added";
        }else{
            button.textContent="❤️ Favorite";
        }
    });
});
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", function () {
    alert("Thank you! Your message has been sent successfully.");
});