function sendMessage(event) {
  event.preventDefault(); // Prevent page reload

  const userInput = document.getElementById("userInputMessage");
  const messageText = userInput.value.trim();

  if (messageText === "") return;

  const chatBody = document.querySelector(".dog-chatbot-body");

  // Display user message
  const userMessageDiv = document.createElement("div");
  userMessageDiv.classList.add("message", "user-message");
  userMessageDiv.innerHTML = `<div class="user-message-text">${messageText}</div>`;
  chatBody.appendChild(userMessageDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Clear input
  userInput.value = "";

  // Show "typing" message temporarily
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("message", "bot-message");
  typingDiv.innerHTML = `<div class="bot-message-text">Dog is typing... 🐾</div>`;
  chatBody.appendChild(typingDiv);
  chatBody.scrollTop = chatBody.scrollHeight;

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
      const botText =
        result.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Woof! 🐶 I couldn't understand that.";

      // Replace typing message with real bot message
      typingDiv.innerHTML = `<div class="bot-message-text">${botText}</div>`;
      chatBody.scrollTop = chatBody.scrollHeight;
    })
    .catch((error) => {
      console.error("API Error:", error);
      typingDiv.innerHTML = `<div class="bot-message-text">Oops! Something went wrong. 🐕</div>`;
    });
}
