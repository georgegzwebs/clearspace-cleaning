
console.log("ClearSpace Cleaning Co. website loaded!");

const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("form-feedback");

    if (!name || !email || !service || !message) {
        feedback.textContent = "Please complete all fields.";
        feedback.style.color = "red";
        return;
    }

    feedback.textContent = "Your form passed validation! Submission is not connected yet.";
    feedback.style.color = "green";

});
