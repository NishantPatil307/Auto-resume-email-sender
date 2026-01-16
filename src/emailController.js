// src/emailController.js
const fs = require('fs');
const path = require('path');
const { sendEmail, generateEmailTemplate } = require('./sendEmails'); // Import the sendEmail function

// // Function to handle sending emails in batches
// async function sendEmailsInBatches(req, res) {
//     const { start, end } = req.body;

//     // Validate input
//     if (typeof start !== 'number' || typeof end !== 'number' || start < 0 || end < start) {
//         return res.status(400).json({ error: 'Invalid start or end parameters' });
//     }

//     // Read data from JSON file
//     const emailDataPath = path.join(__dirname, 'data', 'email-data.json'); // Adjust the path
//     // const emailDataPath = path.join(__dirname, 'data', 'data.json'); // Adjust the path

//     const emailData = JSON.parse(fs.readFileSync(emailDataPath));
//     const resumePath = path.join(__dirname, 'data', 'Nishant_Patil_Resume.pdf');

//     // Slice the data based on start and end indices
//     const batch = emailData.slice(start, end + 1);

//     // Send emails in batches
//     for (const entry of batch) {
//         const email = entry.Email;
//         const subject = `Inquiry About Full Stack Developer Opportunities (Node.js, React.js, MERN)`;
//         const LinkedIn ='https://www.linkedin.com/in/nishant-patil307/'
//         const htmlContent = generateEmailTemplate(entry.Name, entry.Company, LinkedIn); // Generate email content dynamically
//         console.log("entry data", entry);
//         try {
//             await sendEmail(email, subject, htmlContent, resumePath);
//         } catch (error) {
//             return res.status(500).json({ error: 'Failed to send email' });
//         }
//     }

//     res.json({ message: `Emails sent from index ${start} to ${end}` });
// }

async function sendEmailsInBatches(req, res) {
    const { start, end } = req.body;

    // Validate input
    if (typeof start !== 'number' || typeof end !== 'number' || start < 0 || end < start) {
        return res.status(400).json({ error: 'Invalid start or end parameters' });
    }

    // Read data from JSON file
    const emailDataPath = path.join(__dirname, 'data', 'email-data.json');
    const emailData = JSON.parse(fs.readFileSync(emailDataPath));
    const resumePath = path.join(__dirname, 'data', 'Nishant_Patil_Resume.pdf');

    // Slice the data based on start and end indices
    const batch = emailData.slice(start, end + 1);

    // Send emails in batches
    for (const entry of batch) {
        const email = entry.Email.trim(); // Trim spaces
        const subject = `Inquiry About Full Stack Developer Opportunities (Node.js, React.js, MERN)`;
        const LinkedIn = 'https://www.linkedin.com/in/nishant-patil307/';
        const htmlContent = generateEmailTemplate(entry.Name, entry.Company, LinkedIn);

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.error(`Invalid email format: ${email}`);
            continue; // Skip this entry
        }

        console.log("entry data", entry);
        try {
            await sendEmail(email, subject, htmlContent, resumePath);
            await new Promise(resolve => setTimeout(resolve, 2000)); // Delay between emails
        } catch (error) {
            console.error(`Error sending email to ${email}:`, error);
            return res.status(500).json({ error: 'Failed to send email' });
        }
    }

    res.json({ message: `Emails sent from index ${start} to ${end}` });
}
module.exports = { sendEmailsInBatches };