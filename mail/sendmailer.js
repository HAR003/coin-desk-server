import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: "harzaqaryan777@gmail.com",
        pass: "oelx syxp ioey bdgx",
    },
});

const sendMail = (mail, text) => {
    transporter.sendMail({
        from: 'harzaqaryan777@gmail.com',
        to: mail, // mail
        subject: "Verify Your Mail✔️",
        text: text,
    }, (error) => {
        if (error) {
            return error;
        } else {
            console.log("mail is send")
        }
    })
}

export default sendMail