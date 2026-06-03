document.addEventListener("DOMContentLoaded", () => {

    const sendBtn = document.getElementById("sendBtn");
    const chatInput = document.getElementById("chatInput");
    const messages = document.getElementById("messages");

    function sendMessage() {

        const text = chatInput.value.trim();

        if(text === "") return;

        const messageDiv = document.createElement("div");

        messageDiv.classList.add("message", "sent");

        const now = new Date();

        const time =
            now.getHours().toString().padStart(2, "0") +
            ":" +
            now.getMinutes().toString().padStart(2, "0");

        messageDiv.innerHTML = `
            <p>${text}</p>
            <span>${time}</span>
        `;

        messages.appendChild(messageDiv);

        chatInput.value = "";

        messages.scrollTop = messages.scrollHeight;

    }

    sendBtn.addEventListener("click", sendMessage);

    chatInput.addEventListener("keypress", (e) => {

        if(e.key === "Enter") {
            sendMessage();
        }

    });

});