console.log("CONTACT JS CHARGE");

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const subjectField = document.getElementById("subject");
const messageField = document.getElementById("message");


const name = nameField.value.trim();
const email = emailField.value.trim();
const subject = subjectField.value.trim();
const message = messageField.value.trim();

    const data = {
        name,
        email,
        subject,
        message
    };

    console.log("DONNEES ENVOYEES :", data);

    try {

        const response = await fetch("http://localhost:5000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

       const result = await response.json();

const messageBox =
document.getElementById("contact-message");

if (response.ok) {

    messageBox.innerHTML =
    "<p class='success'>✅ Message envoyé avec succès !</p>";

    contactForm.reset();

} else {

    messageBox.innerHTML =
    "<p class='error'>❌ Une erreur est survenue.</p>";

}

    } catch (error) {

        console.error(error);
        alert("Erreur de connexion avec l'API");

    }

});