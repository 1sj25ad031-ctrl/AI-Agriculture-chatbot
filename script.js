const input = document.getElementById("user-input");
const chat = document.getElementById("chat-messages");
const language = document.getElementById("language");
const imageUpload = document.getElementById("image-upload");

function addMessage(text, className) {
    const message = document.createElement("div");
    message.className = className;
    message.textContent = text;
    chat.appendChild(message);
    chat.scrollTop = chat.scrollHeight;
}

function getAnswer(question) {
    const q = question.toLowerCase();
    const lang = language.value;

    if (lang === "kn") {
        if (q.includes("disease") || q.includes("ರೋಗ"))
            return "ಬೆಳೆ ರೋಗ: ಎಲೆಯ ಫೋಟೋವನ್ನು ಪರಿಶೀಲಿಸಿ. ಬೆಳೆ ಹೆಸರು ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ತಿಳಿಸಿ. ಖಚಿತ ರೋಗ ಪತ್ತೆಗೆ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.";

        if (q.includes("fertilizer") || q.includes("ಗೊಬ್ಬರ"))
            return "ಗೊಬ್ಬರ: ಮೊದಲು ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ. ಮಣ್ಣಿನ ಗುಣಮಟ್ಟ ಮತ್ತು ಬೆಳೆಯ ಆಧಾರದ ಮೇಲೆ ಗೊಬ್ಬರ ಬಳಸಿ.";

        if (q.includes("water") || q.includes("irrigation") || q.includes("ನೀರು"))
            return "ನೀರಾವರಿ: ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ. ಬೆಳೆಗೆ ಅಗತ್ಯವಿರುವಷ್ಟು ನೀರು ನೀಡಿ. ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.";

        if (q.includes("weather") || q.includes("ಹವಾಮಾನ"))
            return "ಹವಾಮಾನ: ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಮಳೆ ಬರುವ ಸಾಧ್ಯತೆ ಇದ್ದರೆ ನೀರಾವರಿ ಮತ್ತು ಸಿಂಪಡಣೆ ಯೋಜನೆಯನ್ನು ಬದಲಾಯಿಸಿ.";

        if (q.includes("pest") || q.includes("ಕೀಟ"))
            return "ಕೀಟ ನಿಯಂತ್ರಣ: ಬೆಳೆಗಳನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಹೊಲವನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ. ಅಗತ್ಯವಿದ್ದರೆ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.";

        if (q.includes("crop") || q.includes("ಬೆಳೆ"))
            return "ಬೆಳೆ ಆಯ್ಕೆ: ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹೆಸರು, ಮಣ್ಣಿನ ಪ್ರಕಾರ ಮತ್ತು ನೀರಿನ ಲಭ್ಯತೆಯನ್ನು ತಿಳಿಸಿ.";

        if (q.includes("market") || q.includes("price"))
            return "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ: Agmarknet ಅಥವಾ e-NAM ನಲ್ಲಿ ಇತ್ತೀಚಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.";

        return "ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಬೆಳೆ ಹೆಸರು, ಜಿಲ್ಲೆ ಮತ್ತು ಕೃಷಿ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ. ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.";
    }

    if (q.includes("disease") || q.includes("leaf"))
        return "🌿 Crop Disease Advice:\n1. Identify the affected crop.\n2. Check leaf spots and colour changes.\n3. Upload a clear crop photo.\n4. Consult an agriculture expert for confirmation.";

    if (q.includes("fertilizer"))
        return "🧪 Fertilizer Advice:\n1. Test your soil.\n2. Identify your crop.\n3. Check soil nutrients.\n4. Apply recommended NPK fertilizer according to your soil test.";

    if (q.includes("irrigation") || q.includes("water"))
        return "💧 Irrigation Advice:\n1. Check soil moisture.\n2. Water according to crop requirements.\n3. Avoid waterlogging.\n4. Prefer drip irrigation where suitable.";

    if (q.includes("weather") || q.includes("rain"))
        return "🌦️ Weather Advice:\n1. Check your local IMD forecast.\n2. Plan irrigation according to rainfall.\n3. Avoid spraying during strong winds or expected rain.";

    if (q.includes("pest") || q.includes("insect"))
        return "🐛 Pest Prevention:\n1. Inspect plants regularly.\n2. Maintain field cleanliness.\n3. Remove affected plant parts where appropriate.\n4. Use approved pest control methods.";

    if (q.includes("crop") || q.includes("soil"))
        return "🌾 Crop Selection:\nPlease tell me your district, soil type and water availability. I can help identify suitable crops.";

    if (q.includes("market") || q.includes("price"))
        return "📈 Market Price:\nCheck the latest mandi prices on Agmarknet or e-NAM. Prices depend on location, crop quality and date.";

    return "🙏 Welcome to AgriBot!\nPlease tell me your crop name, district and farming problem. I will guide you step by step.";
}

function sendMessage() {
    const question = input.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user-message");

    input.value = "";

    setTimeout(function () {
        const answer = getAnswer(question);
        addMessage(answer, "bot-message");
    }, 500);
}

function quickAsk(question) {
    input.value = question;
    sendMessage();
}

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

imageUpload.addEventListener("change", function() {
    const file = imageUpload.files[0];

    if (file) {
        document.getElementById("image-name").textContent =
            "Selected image: " + file.name +
            ". Image analysis is not connected yet.";
    }
});
