// const express = require('express');
// const nodemailer = require('nodemailer');
// const bodyParser = require('body-parser');
// const fs = require('fs');
// const cors = require('cors');
// const path = require('path'); // Import path module

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());
// // avaj votm ossk njmp

// // Create a transporter object using SMTP
// const transporter = nodemailer.createTransport({
//     host: 'smtp.gmail.com', // Correct SMTP server for Gmail
//     port: 587, // SMTP port for TLS
//     secure: false, // true for 465, false for other ports
//     auth: {
//         user: 'nishantpatil307@gmail.com', // Your email
//         pass: 'avajvotmossknjmp', // Your email password
//     },
// });

// // Function to send emails
// async function sendEmail(to, subject, text) {
//     const mailOptions = {
//         from: 'nishantpatil307@gmail.com', // Sender address
//         // to: to, // List of recipients
//         to: "nishantpatil2575@gmail.com", // List of recipients
//         subject: subject, // Subject line
//         text: text, // Plain text body
//     };

//     try {
//         const info = await transporter.sendMail(mailOptions);
//         console.log('Email sent: ' + info.response);
//     } catch (error) {
//         console.error('Error sending email: ', error);
//     }
// }

// // API endpoint to send emails in batches
// app.post('/send-emails', async (req, res) => {
//     const { start, end } = req.body;

//     // Validate input
//     if (typeof start !== 'number' || typeof end !== 'number' || start < 0 || end < start) {
//         return res.status(400).json({ error: 'Invalid start or end parameters' });
//     }

//     // Read data from JSON file
//     // const emailDataPath = path.join(__dirname, 'src', 'data', 'data.json'); // Adjust the path 
//     const emailDataPath = path.join(__dirname, 'src', 'data', 'email-data.json'); // Adjust the path 

//     const emailData = JSON.parse(fs.readFileSync(emailDataPath));

//     // Slice the data based on start and end indices
//     const batch = emailData.slice(start, end + 1);

//     // Send emails in batches
//     for (const entry of batch) {
//         const email = entry.Email;
//         const subject = `Hello ${entry.Name},`;
//         const text = `Dear ${entry.Name},\n\nThis is a message for you from ${entry.Company}.\n\nBest regards,\nYour Company`;
//         console.log("entry data", entry);        
//         await sendEmail(email, subject, text);
//     }

//     res.json({ message: `Emails sent from index ${start} to ${end}` });
// });

// // Start the server
// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });


// src/index.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sendEmailsInBatches } = require('./src/emailController'); // Import the controller

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API endpoint to send emails in batches
app.post('/send-emails', sendEmailsInBatches); // Use the controller function

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});