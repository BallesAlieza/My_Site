// Wait until the entire HTML document is loaded before running any code
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Get a reference to the button using its ID
    const alertButton = document.getElementById('alertBtn');
    
    // 2. Add an event listener to the button
    alertButton.addEventListener('click', function() {
        
        // 3. Define the action to take when the button is clicked
        alert('Hello! This is a simple alert, triggered by custom JavaScript.');

        // You could also change the button text or style:
        // alertButton.textContent = 'Clicked!';
        // alertButton.classList.add('btn-success');
    });

    console.log("Bootstrap page fully loaded and script.js is running!");
});