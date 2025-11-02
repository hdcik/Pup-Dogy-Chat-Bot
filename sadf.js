
function sendMessage(event) {
  event.preventDefault(); // Form reload එක prevent කරන්න

  const userInput = document.getElementById("userInputMessage");
  const messageText = userInput.value.trim();

  if (messageText === "") return;

  // Display user message
  const chatBody = document.querySelector(".dog-chatbot-body");
  const userMessageDiv = document.createElement("div");
  userMessageDiv.classList.add("message", "user-message");
  userMessageDiv.innerHTML = `<div class="user-message-text">${messageText}</div>`;
  chatBody.appendChild(userMessageDiv);

  // Clear input
  userInput.value = "";

  // Prepare API request
  const headers = new Headers();
  headers.append("Content-Type", "application/json");

  const raw = JSON.stringify({
    "contents": [
      {
        "parts": [
          {
            "text": messageText
          }
        ]
      }
    ]
  });

  const requestOptions = {
    method: "POST",
    headers: headers,
    body: raw,
    redirect: "follow"
  };

  fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAbMC1R19hatxJL6cf1PQ7GV5cQoFwZ-58", requestOptions)
    .then((response) => response.json())
    .then((result) => {
      const botText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't respond.";

      // Display bot response
      const botMessageDiv = document.createElement("div");
      botMessageDiv.classList.add("message", "bot-message");
      botMessageDiv.innerHTML = `<div class="bot-message-text">${botText}</div>`;
      chatBody.appendChild(botMessageDiv);

      // Auto-scroll to bottom
      chatBody.scrollTop = chatBody.scrollHeight;
    })
    .catch((error) => {
      console.error("API Error:", error);
    });
}
