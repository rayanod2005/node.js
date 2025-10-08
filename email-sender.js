const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'rayanouljnjwsd@gmail.com',      
        pass: 'bifbweuif'           
    }
});

const mailOptions = {
    from: 'rayanouladdsfddse@gmail.com',          
    to: 'rayanouldsdsd@gmail.com',           
    subject: 'Test Email from Node.js 💻',
    text: 'Hello! This is a test email sent using Node.js and Nodemailer.'
};

transporter.sendMail(mailOptions, function(error, info){
    if (error) {
        console.log('❌ Error:', error);
    } else {
        console.log('✅ Email sent: ' + info.response);
    }
});