// Installer : npm install express twilio body-parser @sendgrid/mail
const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");
const sgMail = require("@sendgrid/mail");

const app = express();
app.use(bodyParser.json());

// ⚙️ Identifiants Twilio
const accountSid = "TON_ACCOUNT_SID";   // à récupérer dans Twilio
const authToken = "TON_AUTH_TOKEN";     // à récupérer dans Twilio
const client = twilio(accountSid, authToken);

// ⚙️ Identifiant SendGrid
sgMail.setApiKey("TA_CLE_API_SENDGRID"); // à récupérer dans SendGrid

app.post("/send-sms", async (req, res) => {
  const orderId = req.body.orderId;

  try {
    // ✅ Envoi du SMS
    const sms = await client.messages.create({
      body: `Nouvelle commande reçue : ${orderId}`,
      from: "TON_NUMERO_TWILIO",   // ex: +1415XXXXXXX
      to: "+212709871193"          // ton numéro personnel
    });
    console.log("SMS envoyé avec SID:", sms.sid);

    // ✅ Envoi de l’e‑mail
    const email = {
      to: "tonemail@exemple.com", // ton adresse e‑mail
      from: "no-reply@nextgoal.com",
      subject: `Confirmation de commande ${orderId}`,
      text: `Nouvelle commande reçue sur NextGoal.\nNuméro : ${orderId}\nMerci pour votre confiance.`,
      html: `<h3>Nouvelle commande reçue</h3>
             <p>Numéro : <strong>${orderId}</strong></p>
             <p>Merci pour votre confiance.</p>`
    };
    await sgMail.send(email);
    console.log("E‑mail envoyé avec succès.");

    res.send({ success: true });
  } catch (err) {
    console.error("Erreur d’envoi :", err);
    res.status(500).send({ success: false });
  }
});

app.listen(3000, () => console.log("🚀 Serveur NextGoal démarré sur http://localhost:3000"));

