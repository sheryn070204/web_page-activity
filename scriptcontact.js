// Function that runs when button is clicked
function showMessage() {

    // Get the paragraph where message will appear
    const messageElement = document.getElementById('message');

    // List of formal messages
    const messages = [
        'Hello, and welcome to our website.',
        'My name is Cattie, sheryns assistant.',
        'Please let us know how we may assist you today by sending message on email above.'
    ];

    // Select a random message from the list
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    // Display the selected message
    messageElement.textContent = randomMessage;

    // message will disappear after 5 seconds
    setTimeout(function() {
        messageElement.textContent = "";
    }, 5000);
}

// Console message to confirm JavaScript is working
console.log('Welcome to CUABO Website. JavaScript successfully loaded.');
