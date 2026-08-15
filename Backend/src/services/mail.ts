import nodemailer from 'nodemailer';
import { tamplate } from './tamplate';

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!
    }
});

async function Email(to: string, otp: string) {
    const tamplateB = tamplate(otp);
    await transporter.sendMail({
        from: `"Task Manager" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'OTP Verification',
        html: tamplateB
    });
};

export default Email;