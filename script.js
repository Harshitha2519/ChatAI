// ===== Select elements =====
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const themeBtn = document.getElementById("theme-btn");

// ===== API Configuration =====
const API_KEY = "AIzaSyDKqoRsWRpgQ1lRz5XlHBgbIFVtFSk9R3s"; // <-- Replace with your API key
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

// ===== Theme toggle =====
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeBtn.textContent = document.body.classList.contains("light") ? "◀️" : "▶️";
});

// ===== Add message to chat =====
function addMessage(content, type = "user") {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", type);

    if (type === "bot") {
        msgDiv.innerHTML = content
            .replace(/\n/g, "<br>")                  // Line breaks
            .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>") // Bold
            .replace(/\*(.*?)\*/g, "<i>$1</i>");    // Italic
    } else {
        msgDiv.textContent = content;
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
}

// ===== Fetch bot response from API =====
async function botReply(userMsg) {
    addMessage("Typing...", "bot"); // show typing
    const lastMsg = chatBox.querySelector(".bot:last-child");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    { role: "user", parts: [{ text: userMsg }] },
                ],
            }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error?.message || "API Error");

        const botText = data.candidates[0].content.parts[0].text || "No response";
        lastMsg.innerHTML = botText
            .replace(/\n/g, "<br>")
            .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
            .replace(/\*(.*?)\*/g, "<i>$1</i>");
    } catch (error) {
        lastMsg.textContent = "Error: " + error.message;
    }
}

// ===== Handle form submit =====
chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = userInput.value.trim();
    if (!message) return;
    addMessage(message, "user");
    userInput.value = "";
    botReply(message);
});
