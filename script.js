const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const clearChatBtn = document.getElementById("clearChatBtn");

let messages = JSON.parse(localStorage.getItem("chatMessages")) || [];

const botReplies = [
  "That sounds great!",
  "Nice work. Keep going!",
  "I am just a simple frontend chatbot.",
  "Can you tell me more?",
  "Awesome! Your message was received.",
  "This chat is saved using localStorage."
];

function saveMessages() {
  localStorage.setItem("chatMessages", JSON.stringify(messages));
}

function getCurrentTime() {
  const now = new Date();

  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function createMessageElement(message) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", message.type);

  const textSpan = document.createElement("span");
  textSpan.classList.add("text");
  textSpan.textContent = message.text;

  const timeSpan = document.createElement("span");
  timeSpan.classList.add("time");
  timeSpan.textContent = message.time;

  messageDiv.appendChild(textSpan);
  messageDiv.appendChild(timeSpan);

  return messageDiv;
}

function renderMessages() {
  chatBox.innerHTML = "";

  if (messages.length === 0) {
    const placeholder = {
      text: "Hi! Send a message to start chatting.",
      type: "received",
      time: getCurrentTime()
    };

    chatBox.appendChild(createMessageElement(placeholder));
    scrollToBottom();
    return;
  }

  messages.forEach((message) => {
    chatBox.appendChild(createMessageElement(message));
  });

  scrollToBottom();
}

function addMessage(text, type, shouldSave = true) {
  const message = {
    text,
    type,
    time: getCurrentTime()
  };

  messages.push(message);
  chatBox.appendChild(createMessageElement(message));

  if (shouldSave) {
    saveMessages();
  }

  scrollToBottom();
}

function getBotReply(userMessage) {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
    return "Hello! How can I help you?";
  }

  if (lowerMessage.includes("project")) {
    return "This is a real-time frontend chat interface project.";
  }

  if (lowerMessage.includes("github")) {
    return "You can upload these files to GitHub and enable GitHub Pages.";
  }

  if (lowerMessage.includes("bye")) {
    return "Goodbye! Have a great day.";
  }

  const randomIndex = Math.floor(Math.random() * botReplies.length);
  return botReplies[randomIndex];
}

function scrollToBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const userMessage = messageInput.value.trim();

  if (!userMessage) {
    return;
  }

  addMessage(userMessage, "sent");
  messageInput.value = "";

  setTimeout(() => {
    const reply = getBotReply(userMessage);
    addMessage(reply, "received");
  }, 600);
});

clearChatBtn.addEventListener("click", () => {
  const confirmed = confirm("Are you sure you want to clear the chat?");

  if (!confirmed) {
    return;
  }

  messages = [];
  localStorage.removeItem("chatMessages");
  renderMessages();
});

renderMessages();
