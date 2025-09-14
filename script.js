let currentChatId = null;

async function sendMessage(prompt) {
    const input = document.getElementById('user-input');
    const message = prompt || input.value.trim();
    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    input.value = '';

    try {
        const response = await fetch('https://chat.fifty.su/api/v1/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'fc-680d085d-39ec-4584-8707-0eb12a0d4eb5' // Replace with your API key
            },
            body: JSON.stringify({
                text: message,
                modelName: 'gemini-2.5-flash-lite',
                //formatHtml: true,
                systemPrompt: 'Твоя задача - создать креативный и уникальный сайт на тему, которую я тебе дам. Используй HTML для форматирования текста. Будь креативным и неожиданным!\nИСПОЛЬЗУЙ ТОЛЬКО HTML, НИ В КОЕМ СЛУЧАЕ НЕ ПИШИ CSS ИЛИ JS! НЕ ПИШИ НИЧЕГО, КРОМЕ HTML!',  
                chatId: currentChatId
            })
        });

        const data = await response.json();
        currentChatId = data.chatId;

        // Add AI response to chat
        addMessageToChat(data.response, 'ai');

        // Update dynamic content if response contains HTML
        if (data.response.includes('<')) {
            document.getElementById('dynamic-content').innerHTML = data.response;
        }

    } catch (error) {
        console.error('Error:', error);
        addMessageToChat('Sorry, an error occurred.', 'ai');
    }
}

function addMessageToChat(message, type) {
    message = message.replace('```html ', '').replace('```', ''); // Remove code block markers
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.textContent = message;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate initial random content when page loads
window.addEventListener('load', () => {
    const prompt = `Создай креативный и уникальный сайт на свободную тему (придумай сам). Добавь привлекательный заголовок, интересный контент и яркие визуальные описания. Сделай его весёлым и неожиданным! Используй HTML для форматирования.`;
    sendMessage(prompt);
});

document.getElementById('collapse-chat').addEventListener('click', function() {
    const chatContainer = document.querySelector('.chat-container');
    chatContainer.classList.toggle('collapsed');
});
