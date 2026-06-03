document.addEventListener("DOMContentLoaded", () => {

    const card = document.getElementById("houseCard");
    const likeBtn = document.getElementById("likeBtn");
    const dislikeBtn = document.getElementById("dislikeBtn");

    const messageBtn = document.getElementById("messageBtn");
    const messagePopup = document.getElementById("messagePopup");
    const sendMessageBtn = document.getElementById("sendMessageBtn");
    const messageInput = document.getElementById("messageInput");

    // Demo boliger
    const houses = [
        {
            image: "img/hus1.webp",
            location: "Østerbro, København",
            title: "Østerbrogade 88",
            price: "8.450.000 kr.",
            monthly: "32.400 kr.",
            size: "164 M²",
            rooms: "5 VÆR."
        },
        {
            image: "img/hus2.webp",
            location: "Aarhus C",
            title: "Søndergade 21",
            price: "5.995.000 kr.",
            monthly: "21.200 kr.",
            size: "122 M²",
            rooms: "4 VÆR."
        },
        {
            image: "img/hus3.webp",
            location: "Odense",
            title: "Skovengen 14",
            price: "3.750.000 kr.",
            monthly: "14.600 kr.",
            size: "98 M²",
            rooms: "3 VÆR."
        }
    ];

    let currentIndex = 0;

    function updateCard() {

        const house = houses[currentIndex];

        card.innerHTML = `
            <img src="${house.image}" alt="Bolig">

            <div class="house-info">
                <p class="location"><img src="img/pin.png" alt=""> ${house.location}</p>

                <h2>${house.title}</h2>

                <div class="price-row">

                    <div>
                        <h3>${house.price}</h3>
                        <p>Månedlig ydelse: ${house.monthly}</p>
                    </div>

                    <div class="details">
                        <span>${house.size}</span>
                        <span>${house.rooms}</span>
                    </div>

                </div>
            </div>
        `;
    }

    function nextHouse() {
        currentIndex++;

        if (currentIndex >= houses.length) {
            currentIndex = 0;
        }

        updateCard();
    }

    likeBtn.addEventListener("click", () => {

        card.classList.add("swipe-right");

        setTimeout(() => {
            card.classList.remove("swipe-right");
            nextHouse();
        }, 400);

    });

    dislikeBtn.addEventListener("click", () => {

        card.classList.add("swipe-left");

        setTimeout(() => {
            card.classList.remove("swipe-left");
            nextHouse();
        }, 400);

    });

    // Åbn/luk besked-popup
messageBtn.addEventListener("click", () => {
    messagePopup.classList.toggle("active");
});

// Send besked
sendMessageBtn.addEventListener("click", () => {

    const message = messageInput.value.trim();

    if(message === "") return;

    console.log("Besked sendt:", message);

    // Her kan du senere sende til database/Supabase

    messageInput.value = "";

    messagePopup.classList.remove("active");

});

});

