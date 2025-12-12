document.addEventListener('DOMContentLoaded', () => {
    const chatBody = document.getElementById('chatbot-body');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');


    const knowledgeBase = {
        'hello': 'Hello! I am Farmer Bot. I can help you with basic agriculture questions. Try asking about "soil science" or "pest control".',
        'hi': 'Hello! I am Farmer Bot. I can help you with basic agriculture questions. Try asking about "soil science" or "pest control".',
        'how are you': 'I am a chatbot, so I am always ready to assist! How can I help you learn about agriculture?',
        'soil science': 'Soil science is crucial! It involves understanding soil types, nutrients, pH, and water retention. Proper soil management is the foundation of a good harvest.',
        'pest control': 'For sustainable pest control, consider Integrated Pest Management (IPM). This uses a combination of biological, cultural, and chemical tools, prioritizing the least harmful methods first.',
        'hydroponics': 'Hydroponics is a method of growing plants without soil, using mineral nutrient solutions in a water solvent. It allows for precise control over nutrient intake and often results in higher yields.',
        'thank you': 'You\'re welcome! Let me know if you have any other questions.',
        'bye': 'Goodbye! Happy farming and learning!',
        'default': 'I am sorry, I do not have information on that topic yet. Try asking about "soil science", "pest control", or "hydroponics".'
    };


    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(`${sender}-message`);
        messageDiv.textContent = text;
        chatBody.appendChild(messageDiv);
        
        
        chatBody.scrollTop = chatBody.scrollHeight;
    }


    function getBotResponse(userMessage) {
        const lowerCaseMessage = userMessage.toLowerCase().trim();

    
        for (const key in knowledgeBase) {
            if (lowerCaseMessage.includes(key)) {
                return knowledgeBase[key];
            }
        }
        

        return knowledgeBase['default'];
    }


    function handleUserInput() {
        const userText = userInput.value.trim();
        
        if (userText === '') return;

    
        addMessage(userText, 'user');
        userInput.value = ''; 


        setTimeout(() => {
            const botResponse = getBotResponse(userText);
            addMessage(botResponse, 'bot');
        }, 500); 
    }

    sendButton.addEventListener('click', handleUserInput);
    
    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleUserInput();
        }
    });

   
    const chatHeader = document.getElementById('chatbot-header');
    chatHeader.addEventListener('click', () => {
        chatBody.classList.toggle('hidden'); 
        document.querySelector('.chatbot-footer').classList.toggle('hidden');
    });
    
});