const chatInput = document.querySelector('.chat-input');
const sendButton = document.querySelector('.send-button');
const messagesContainer = document.querySelector('.messages');

sendButton.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
        const messageElement = document.createElement('div');
        messageElement.textContent = message;
        messagesContainer.appendChild(messageElement);
        chatInput.value = '';
    }
});
