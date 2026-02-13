function showMessage() {
    const messageElement = document.getElementById('message');
    const messages = [
        ' HELLO I AM A HUMAN HELPER',
        ' MY NAME IS CATTIE AND I AM HERE TO HELP YOU',
        ' WHAT CAN I HELP YOU WITH TODAY?',
    
    ];
    
    // random selection of messgae
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Display
    messageElement.textContent = randomMessage;
    messageElement.classList.add('show');
    
    // Hide the message after 3 seconds
    setTimeout(function() {
        messageElement.classList.remove('show');
    }, 3000);
}

// Add console message for fun
console.log('✨ Welcome to CUABO! JavaScript is loaded and ready!');