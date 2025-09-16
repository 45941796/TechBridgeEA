document.addEventListener('DOMContentLoaded', () => {
    const chatbot = document.createElement('div');
    chatbot.id = 'chatbot';
    chatbot.innerText = 'Chat with Us!';
    document.body.appendChild(chatbot);

    const messages = document.createElement('div');
    messages.id = 'chatbot-messages';
    document.body.appendChild(messages);

    chatbot.addEventListener('click', () => {
        messages.style.display = messages.style.display === 'none' ? 'block' : 'none';
        messages.innerHTML = `
            <p><strong>TechBridge Bot:</strong> Hi! Ask me anything about our training or jobs.</p>
            <p><strong>You:</strong> <input type="text" id="chat-input" placeholder="Type here..."></p>
            <button onclick="sendMessage()">Send</button>
        `;
        // Trigger animation on open
        messages.classList.add('animate__animated', 'animate__fadeInUp');
    });
});

function sendMessage() {
    const input = document.getElementById('chat-input').value.toLowerCase();
    const messages = document.getElementById('chatbot-messages');
    let response = 'Sorry, I didn’t get that. Try asking about courses or jobs!';
    if (input.includes('course') || input.includes('training')) {
        response = 'We offer free courses in coding, AI, data annotation, and agri-tech. Check the Training page!';
    } else if (input.includes('job')) {
        response = 'Explore remote and local tech jobs on our Jobs page. Apply today!';
    } else if (input.includes('walter')) {
        response = 'Contact Walter Koech, CEO, at +254714392009 or via the Contact page!';
    }
    messages.innerHTML += `<p><strong>TechBridge Bot:</strong> ${response}</p>`;
}