const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();


const app = express();


// Middlewares
app.use(cors());
app.use(express.json());



// Test API
app.get("/", (req, res) => {

    res.send("API Africa Shoes fonctionne !");

});




// Route formulaire contact

app.post("/contact", async (req, res) => {


    const {
        name,
        email,
        subject,
        message
    } = req.body;



    console.log("Nouvelle demande reçue :");
    console.log(req.body);



    try {


        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {

                user: process.env.EMAIL_USER,

                pass: process.env.EMAIL_PASS

            },

            tls: {

                rejectUnauthorized: false

            }

        });



        await transporter.sendMail({


            from: process.env.EMAIL_USER,


            replyTo: email,


            to: process.env.EMAIL_USER,


            subject: "Nouvelle demande Africa Shoes : " + subject,


            text:
`
Nom : ${name}

Email client : ${email}

Sujet : ${subject}

Message :

${message}

`

        });



        res.status(200).json({

            success: true,

            message: "Message envoyé avec succès !"

        });



    } catch(error) {


        console.error("Erreur mail :", error);


        res.status(500).json({

            success:false,

            message:"Erreur lors de l'envoi du message."

        });


    }


});





// Démarrage serveur

app.listen(process.env.PORT || 5000, () => {


    console.log(
        "API Africa Shoes lancée sur http://localhost:5000"
    );


});