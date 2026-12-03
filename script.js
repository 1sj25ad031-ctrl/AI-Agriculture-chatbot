const input = document.getElementById("user-input");
const chat = document.getElementById("chat-messages");
const language = document.getElementById("language");
const imageUpload = document.getElementById("image-upload");

const cameraUpload = document.getElementById("camera-upload");
const imagePreview = document.getElementById("image-preview");
const imageName = document.getElementById("image-name");
const scanButton = document.getElementById("scan-btn");
const scanResult = document.getElementById("scan-result");
const voiceButton = document.getElementById("voice-btn");

// Store selected image
let selectedImage = null;

// ---------------- CHAT MESSAGES ----------------

function addMessage(text, className) {
    const message = document.createElement("div");
    message.className = className;
    message.textContent = text;
    chat.appendChild(message);
    chat.scrollTop = chat.scrollHeight;
}

// ---------------- CHATBOT ANSWERS ----------------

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
            return "ಹವಾಮಾನ: ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.";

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
        return "🧪 Fertilizer Advice:\n1. Test your soil.\n2. Identify your crop.\n3. Check soil nutrients.\n4. Apply recommended fertilizer according to your soil test.";

    if (q.includes("irrigation") || q.includes("water"))
        return "💧 Irrigation Advice:\n1. Check soil moisture.\n2. Water according to crop requirements.\n3. Avoid waterlogging.\n4. Prefer drip irrigation where suitable.";

    if (q.includes("weather") || q.includes("rain"))
        return "🌦️ Weather Advice:\n1. Check your local weather forecast.\n2. Plan irrigation according to rainfall.";

    if (q.includes("pest") || q.includes("insect"))
        return "🐛 Pest Prevention:\n1. Inspect plants regularly.\n2. Maintain field cleanliness.\n3. Remove affected plant parts where appropriate.\n4. Use approved pest control methods.";

    if (q.includes("crop") || q.includes("soil"))
        return "🌾 Crop Selection:\nPlease tell me your district, soil type and water availability.";

    if (q.includes("market") || q.includes("price"))
        return "📈 Market Price:\nCheck the latest mandi prices on Agmarknet or e-NAM.";

    return "🙏 Welcome to AgriBot!\nPlease tell me your crop name, district and farming problem. I will guide you step by step.";
}

// ---------------- VOICE OUTPUT ----------------

function speakText(text) {
    if (!("speechSynthesis" in window)) {
        addMessage("Voice output is not supported in this browser.", "bot-message");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    if (language.value === "kn") {
        speech.lang = "kn-IN";
    } else {
        speech.lang = "en-IN";
    }

    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}

// ---------------- SEND MESSAGE ----------------

function sendMessage() {
    const question = input.value.trim();

    if (question === "") return;

    addMessage(question, "user-message");

    input.value = "";

    setTimeout(function () {
        const answer = getAnswer(question);

        addMessage(answer, "bot-message");

        // Speak chatbot answer
        speakText(answer);

    }, 500);
}

function quickAsk(question) {
    input.value = question;
    sendMessage();
}

if (input) {
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });
}

// ---------------- VOICE INPUT ----------------

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function (event) {
        const spokenText = event.results[0][0].transcript;

        input.value = spokenText;

        sendMessage();
    };

    recognition.onerror = function (event) {
        addMessage("Voice error: " + event.error, "bot-message");
    };

    recognition.onend = function () {
        if (voiceButton) {
            voiceButton.textContent = "🎤 Voice";
        }
    };

    if (voiceButton) {
        voiceButton.addEventListener("click", function () {

            recognition.lang =
                language.value === "kn" ? "kn-IN" : "en-IN";

            voiceButton.textContent = "Listening...";

            recognition.start();
        });
    }

} else if (voiceButton) {
    voiceButton.addEventListener("click", function () {
        addMessage(
            "Voice input is not supported in this browser. Try Chrome.",
            "bot-message"
        );
    });
}

// ---------------- IMAGE PREVIEW ----------------

function handleImage(file) {

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        alert("Image must be smaller than 10 MB.");
        return;
    }

    selectedImage = file;

    if (imagePreview) {
        imagePreview.src = URL.createObjectURL(file);
        imagePreview.style.display = "block";
    }

    if (imageName) {
        imageName.textContent = "Selected image: " + file.name;
    }

    if (scanResult) {
        scanResult.textContent = "";
    }
}

if (imageUpload) {
    imageUpload.addEventListener("change", function () {
        handleImage(imageUpload.files[0]);
    });
}

if (cameraUpload) {
    cameraUpload.addEventListener("change", function () {
        handleImage(cameraUpload.files[0]);
    });
}

// ---------------- AI CROP DISEASE SCANNER ----------------

async function scanDisease() {

    if (!selectedImage) {
        alert("Please select or capture a crop image first.");
        return;
    }

    if (scanButton) {
        scanButton.disabled = true;
        scanButton.textContent = "Scanning...";
    }

    if (scanResult) {
        scanResult.textContent =
            language.value === "kn"
                ? "ದಯವಿಟ್ಟು ಕಾಯಿರಿ... ನಿಮ್ಮ ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ."
                : "Please wait... Analyzing your crop image.";
    }

    try {

        const formData = new FormData();

        formData.append("image", selectedImage);
        formData.append("language", language.value);

        const response = await fetch("/api/diagnose", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Disease analysis failed.");
        }

        const result =
            data.result ||
            data.diagnosis ||
            data.message ||
            data;

        const resultText =
            typeof result === "string"
                ? result
                : JSON.stringify(result, null, 2);

        if (scanResult) {
            scanResult.textContent = resultText;
        }

        addMessage(
            language.value === "kn"
                ? "ನಿಮ್ಮ ಬೆಳೆ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ."
                : "Your crop image analysis is complete.",
            "bot-message"
        );

        speakText(resultText);

    } catch (error) {

        console.error("Scanner error:", error);

        if (scanResult) {
            scanResult.textContent =
                "Error: " + error.message +
                "\nPlease check your backend server and API key.";
        }

    } finally {

        if (scanButton) {
            scanButton.disabled = false;
            scanButton.textContent = "🔍 Scan Disease";
        }
    }
}

if (scanButton) {
    scanButton.addEventListener("click", scanDisease);
}
