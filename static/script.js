let isWaiting = false;

async function sendMessage() {
    if (isWaiting) return;

    isWaiting = true;

    const input = document.getElementById("user-input");
    const message = input.value;

    if (message.trim() === "") {
        isWaiting = false;
        return;
    }

    addMessage("user", message);
    input.value = "";

    const loadingId = addMessage("bot", "入力中...");

    try {
        const reply = await getAIResponse(message);

        const loadingMessage = document.getElementById(loadingId);
        loadingMessage.remove();

        await typeMessage(reply);

        isWaiting = false;

    } catch (error) {
        const loadingMessage = document.getElementById(loadingId);

        if (loadingMessage) {
            loadingMessage.remove();
        }

        addMessage(
            "bot",
            "申し訳ございません。エラーが発生しました。しばらくしてからもう一度お試しください。"
        );

        console.error(error);
        isWaiting = false;
    }
}


function addMessage(role, text) {

    const chatBox = document.getElementById("chat-box");

    const msg = document.createElement("div");

    const id = "msg-" + Date.now() + "-" + Math.random().toString(36).substring(2);
    msg.id = id;

    msg.classList.add("message");

    if (role === "user") {
        msg.classList.add("user-message");
    } else {
        msg.classList.add("bot-message");
    }

    const time = getCurrentTime();

if (role === "bot") {

    msg.innerHTML =
        '<div class="avatar">AI</div>' +
        text +
        '<div class="time">' +
        time +
        '</div>';

} else {

    msg.innerHTML =
        text +
        '<div class="time">' +
        time +
        '</div>';
}

    chatBox.appendChild(msg);

    chatBox.scrollTop = chatBox.scrollHeight;

    return id;
}


function removeMessage(id) {

    const element = document.getElementById(id);

    if (element) {
        element.remove();
    }
}



function getCurrentTime() {

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");

    const minutes = String(now.getMinutes()).padStart(2, "0");

    return hours + ":" + minutes;
}



async function typeMessage(text) {

    const chatBox = document.getElementById("chat-box");

    const msg = document.createElement("div");

    msg.classList.add("message");
    msg.classList.add("bot-message");

    const time = getCurrentTime();

    msg.innerHTML =
        '<div class="avatar">AI</div>' +
        '<span class="typing-text"></span>' +
        '<div class="time">' +
        time +
        '</div>';

    chatBox.appendChild(msg);

    const typingText = msg.querySelector(".typing-text");

    let currentText = "";

    for (let i = 0; i < text.length; i++) {

        currentText += text[i];

        typingText.innerText = currentText;

        chatBox.scrollTop = chatBox.scrollHeight;

        await new Promise(resolve =>
            setTimeout(resolve, 50)
        );
    }
}



async function getAIResponse(message) {

    const response = await fetch(
        "/ask?message=" + encodeURIComponent(message)
    );

    const data = await response.json();

    return data.reply;
}

   

const input = document.getElementById("user-input");

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


function quickQuestion(text) {

    const input = document.getElementById("user-input");

    input.value = text;

    sendMessage();
}

document.getElementById("send-btn")
    .addEventListener("click", sendMessage);


window.onload = function () {

    addMessage(
        "bot",
        `こんにちは。
神戸観光AIサポートです。

神戸の観光地、グルメ、交通に関するご質問にお答えします。

下のFAQボタンからもご利用いただけます。`
    );

};