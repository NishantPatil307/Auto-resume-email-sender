// src/sendEmails.js
const nodemailer = require('nodemailer');

// Create a transporter object using SMTP
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // Correct SMTP server for Gmail
    port: 587, // SMTP port for TLS
    secure: false, // true for 465, false for other ports
    auth: {
        user: 'nishantpatil307@gmail.com', // Your email
        pass: 'avajvotmossknjmp', // Your email password or App Password
    },
});

// Function to send emails
async function sendEmail(to, subject, htmlContent, resumePath) {
    const mailOptions = {
        from: 'nishantpatil307@gmail.com', // Sender address
        to: to, // List of recipients
        // to: "nishantpatil2575@gmail.com", // List of recipients
        subject: subject, // Subject line
        // text: text, // Plain text body
        html: htmlContent, // Send the HTML content as email body
        attachments: [
            {
                filename: 'Nishant_Patil_Resume.pdf', // Name of the file attachment
                path: resumePath, // Absolute path to the resume file
                contentType: 'application/pdf', // Specify the MIME type for PDF
            },
        ],
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
    } catch (error) {
        console.error('Error sending email: ', error);
        throw error; // Rethrow the error for handling in the controller
    }
}

// function generateEmailTemplate(recipientName, linkedInProfile) {
//     return `
//     <html>
//         <body>
//             <p>Dear ${recipientName},</p>
//             <p>I hope you're doing well. My name is <strong>Nishant Patil</strong>, and I am a Full Stack Developer with over 1.4 years of experience specializing in Node.js, React.js, and the MERN stack. I am reaching out to inquire about any available openings within your organization that align with my skill set.</p>
//             <p>I have hands-on experience in developing scalable backend services using Node.js and Express.js, building dynamic frontend applications with React.js and Redux, and working with MongoDB and MySQL for data storage. Additionally, I have implemented JWT-based authentication, role-based access control, and real-time data updates using Socket.io and Redis.</p>
//             <p>In addition to my development skills, I have hands-on experience with AWS EC2 and have deployed applications using Elastic Beanstalk, ensuring smooth scaling and efficient performance. I am also proficient in CI/CD pipelines for automated deployments, streamlining the application release and update process.</p>
//             <p>I am passionate about building high-performance applications and would be thrilled to explore opportunities to contribute to your team’s success. Please find my resume attached for your reference. I look forward to discussing how my skills and experience can benefit your organization.</p>
//             <p>Best regards,</p>
//             <p><strong>Nishant Patil</strong><br>
//             +91 7768052738<br>
//             nishantpatil307@gmail.com<br>
//             <a href="${linkedInProfile}">LinkedIn Profile</a></p>
//         </body>
//     </html>`;
// }

// src/emailTemplate.js
function generateEmailTemplate(recipientName, recipientCompany, linkedInProfile) {
    return `
   <html>
  <body>
    <p>Dear ${recipientName},</p>

    <p>
      I hope this message finds you well. My name is <strong>Nishant Patil</strong>, and I am a Full Stack Developer with over 1.6 years of professional experience specializing in the MERN stack, particularly Node.js and React.js. I am reaching out to explore potential opportunities at <strong>${recipientCompany}</strong> where I can bring my backend and frontend development expertise to your team.
    </p>

    <p>
      My core competencies include building scalable backend systems using Node.js, Express.js, and MongoDB, developing RESTful APIs and real-time features using Redis and Socket.io, and implementing robust JWT-based authentication with role-based access control. I have also worked with Redux and TypeScript to create maintainable frontend applications.
    </p>

    <p>
      I am well-versed in cloud infrastructure using AWS (EC2, S3) and have experience deploying and maintaining applications with CI/CD tools like GitHub Actions and Jenkins. My recent projects involved integrating OpenAI (GPT-4) for conversational AI, building high-load Telegram Mini Apps with 600k+ users, and implementing real-time data pipelines.
    </p>

    <p>
      I am enthusiastic about contributing to <strong>${recipientCompany}</strong> and driving impactful software solutions. I’ve attached my resume for your reference and would appreciate the opportunity to discuss how I can contribute to your engineering goals.
    </p>

    <p>Best regards,</p>
    <p>
      <strong>Nishant Patil</strong><br />
      +91 7768052738<br />
      nishantpatil307@gmail.com<br />
      <a href="${linkedInProfile}">LinkedIn Profile</a>
    </p>
  </body>
</html>
`;
}
// function generateEmailTemplate(recipientName, companyName, linkedInProfile) {
//     return `
//     <html>
//         <body>
//             <p>Dear ${recipientName},</p>
//             <p>I hope you're doing well. My name is <strong>Nishant Patil</strong>, and I am a Full Stack Developer with over 1.4 years of experience specializing in Node.js, React.js, and the MERN stack. I am reaching out to inquire about opportunities at <strong>${companyName}</strong> that align with my skill set.</p>
//             <p>I have hands-on experience in developing scalable backend services using Node.js and Express.js, building dynamic frontend applications with React.js and Redux, and working with MongoDB and MySQL for data storage. Additionally, I have implemented JWT-based authentication, role-based access control, and real-time data updates using Socket.io and Redis.</p>
//             <p>In addition, I have hands-on experience with AWS EC2 and have deployed applications using Elastic Beanstalk, ensuring smooth scaling and efficient performance. I am also proficient in CI/CD pipelines for automated deployments, streamlining the application release and update process.</p>
//             <p>I am passionate about building high-performance applications and would be thrilled to contribute to your team’s success. Please find my resume attached for your reference. I look forward to discussing how my skills and experience can benefit your organization.</p>
//             <p>Best regards,</p>
//             <p><strong>Nishant Patil</strong><br>
//             +91 7768052738<br>
//             nishantpatil307@gmail.com<br>
//             <a href="${linkedInProfile}">LinkedIn Profile</a></p>
//         </body>
//     </html>`;
// }
module.exports = { sendEmail, generateEmailTemplate };