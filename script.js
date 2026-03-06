// Wait for the HTML document to finish loading before running the script 
document.addEventListener('DOMContentLoaded', function() {

    // Get the recommendation form element using its ID
    const form = document.getElementById('rec-form');

    // Task 9: Listen for the form submission event
    form.addEventListener('submit', function(e) {

    // Prevent the default form behaviour (which reloads the page)
    e.preventDefault();

    // Get the value entered in the name field and remove extra spaces
    const name = document.getElementById('rec-name').value.trim();

    // Get the value entered in the recommendation text field and remove extra spaces
    const text = document.getElementById('rec-text').value.trim();

    // Check if both the name and recommendation text fields are filled 
    if (name && text) {

    // Task 9: Display a confirmation pop-up message to the user
    alert(`Thank you, ${name}! Your recommendation has been added.`);

    // Create a new div element to hold the recommendation
    const newRec = document.createElement('div');

    // Assign the CSS class 'rec-card' to style the recommendation card
    newRec.className = 'rec-card';

    // Insert the recommendation text and the name of the person
    newRec.innerHTML = `<p>"${text}"</p><p><strong>- ${name}</strong></p>`;

    // Task 7: Add the new recommendation card to the recommendation list section
    document.getElementById('rec-list').appendChild(newRec);

    // Reset the form fields so the user can enter a new recommendation
       form.reset();
     }
    });
 });    