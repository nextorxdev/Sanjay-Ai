class SanjayAI {
    constructor() {
        this.chatBox = document.getElementById('chatBox');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.loading = document.getElementById('loading');
        
        this.init();
    }
    
    init() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Quick question buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.dataset.question;
                this.userInput.value = question;
                this.sendMessage();
            });
        });
    }
    
    async sendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.userInput.value = '';
        
        // Show loading
        this.showLoading();
        
        try {
            // Simulate AI response (replace with real API later)
            const response = await this.getAIResponse(message);
            this.hideLoading();
            this.addMessage(response, 'ai');
        } catch (error) {
            this.hideLoading();
            this.addMessage("Sorry, I'm having trouble responding right now. Please try again!", 'ai');
        }
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = sender === 'user' ? 'message user-message' : 'message ai-message';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                ${sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>'}
            </div>
            <div class="message-content">
                <p>${this.formatMessage(text)}</p>
            </div>
        `;
        
        this.chatBox.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatMessage(text) {
        // Basic markdown-like formatting
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }
    
    async getAIResponse(message) {
        // Simulate typing delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        
        // Demo responses - REPLACE THIS WITH REAL AI API
        const responses = {
            'hello': "Hello! How can I help you today? 😊",
            'how are you': "I'm doing great, thanks for asking! Ready to help with any questions you have.",
            'what can you do': "I can help with:\n• Answering questions\n• Explaining concepts\n• Coding help\n• Math problems\n• General knowledge\n• And much more!",
            'quantum': "Quantum computing uses qubits instead of bits. Qubits can be 0, 1, or both simultaneously (superposition), enabling massive parallel computation. Think of it like having infinite universes computing at once! 🌌",
            'python': "```python\ndef sort_list(lst):\n    return sorted(lst)\n\n# Example:\nmy_list = [3, 1, 4, 1, 5]\nprint(sort_list(my_list))  # [1, 1, 3, 4, 5]\n```",
            default: `Great question about "${message}"! 

Here's what I know: This is a demo response. In a real implementation, you'd connect to an AI API like:

**OpenAI GPT**: `https://api.openai.com/v1/chat/completions`
**Grok API**: `https://api.x.ai/v1/chat/completions`
**Google Gemini**: `https://generativelanguage.googleapis.com`

Want me to show you how to integrate a real AI API?`
        };
        
        const lowerMessage = message.toLowerCase();
        for (let key in responses) {
            if (lowerMessage.includes(key)) {
                return responses[key];
            }
        }
        
        return responses.default;
    }
    
    showLoading() {
        this.loading.classList.remove('hidden');
    }
    
    hideLoading() {
        this.loading.classList.add('hidden');
    }
    
    scrollToBottom() {
        this.chatBox.scrollTop = this.chatBox.scrollHeight;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new SanjayAI();
});