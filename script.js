// MESAAGE THAT WILL DISPLAY WHEN YOU CLICK THE BUTTON


function showMessage() {
    const messageElement = document.getElementById('message');
    const messages = [
        ' WHY DID YOU CLICK THE BUTTON?',
        ' TRY ANOTHER ONE',
        ' JUST SIMPLE CLICKABLE BUTTON',
        ' TY FOR TRYING THIS OUT',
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
