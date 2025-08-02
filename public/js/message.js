const socket = io();
const chatIcon = document.getElementById("icon-chat");
const chatBox = document.getElementById("chat");
const chatNowButtons = document.querySelectorAll(".chat-now");
const allChatPage = document.querySelector(".all-chat");
const startChatPage = document.querySelector(".start-chat");
const backIcon = document.querySelector(".icon-chatBack");
const allChatMessages = document.querySelectorAll(".allchat-message");
const messageInput = document.querySelector(".input-message");
const messageContainer = document.querySelector(".chat-body");
let isChatVisible = false;

chatIcon.addEventListener("click", () => {
  if (!isChatVisible) {
    chatBox.style.display = "flex";
    chatBox.classList.add("show");
    chatBox.classList.remove("hide");
    allChatPage.style.display = "flex";
    startChatPage.style.display = "none";
    isChatVisible = true;
  } else {
    chatBox.classList.add("hide");
    setTimeout(() => {
      chatBox.style.display = "none";
    }, 300);
    isChatVisible = false;
  }
});

allChatMessages.forEach((message) => {
  message.addEventListener("click", () => {
    allChatPage.style.display = "none";
    startChatPage.style.display = "flex";
  });
});

backIcon.addEventListener("click", () => {
  startChatPage.style.display = "none";
  allChatPage.style.display = "flex";
});

chatNowButtons.forEach((chatNowButton) => {
  chatNowButton.addEventListener("click", (event) => {
    event.preventDefault();
    allChatPage.style.display = "none";
    startChatPage.style.display = "flex";
    chatBox.style.display = "flex";
  });
});

function escapeHTML(string) {
  const div = document.createElement("div");
  div.innerText = string;
  return div.innerHTML;
}

function sendMessage() {
  const message = messageInput.value.trim();
  if (message) {
    displaySentMessage(message);
    socket.emit("chat message", message);
    messageInput.value = "";
  } else {
    alert("Pesan tidak boleh kosong!");
  }
}

function displaySentMessage(message) {
  const newMessage = document.createElement("div");
  newMessage.classList.add("message", "sent");
  newMessage.innerHTML = `<p>${escapeHTML(
    message
  )}</p><img src="../public/img/profile/kucing-jamur.png" alt="Pengirim">`;
  messageContainer.appendChild(newMessage);
  autoScrollToBottom(messageContainer);
}

socket.on("chat message", (msg) => {
  const newMessage = document.createElement("div");
  newMessage.classList.add("message", "received");
  newMessage.innerHTML = `<img src="../public/img/profile/petani.jfif" alt="Petani"><p>${escapeHTML(
    msg
  )}</p>`;
  messageContainer.appendChild(newMessage);

  if (chatBox.style.display === "none" || !chatBox.style.display) {
    chatIcon.classList.add("new-message");
    setTimeout(() => chatIcon.classList.remove("new-message"), 3000);
  }

  autoScrollToBottom(messageContainer);
});

function autoScrollToBottom(container) {
  const shouldScroll =
    container.scrollTop + container.clientHeight === container.scrollHeight;

  if (shouldScroll) {
    container.scrollTop = container.scrollHeight;
  }
}

document.querySelector(".send-icon").addEventListener("click", sendMessage);
document.querySelector(".input-message").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

chatIcon.addEventListener("click", () => {
  chatIcon.classList.remove("new-message");
});