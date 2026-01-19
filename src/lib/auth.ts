import { betterAuth, string } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../../lib/prisma";
import nodemailer from "nodemailer"
// If your Prisma file is located elsewhere, you can change the path

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: "sujonbiswasdev@gmail.com",
        pass: "smwa icgs uyle dihn",
    },
});

// email verification for html templete

const htmltemplete=(user:any,url:any,token:any,Verificationur:any)=>{
 const htmlTemplete = ` 


<!DOCTYPE html>

<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email Verification</title>

  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f6f8;
      font-family: Arial, Helvetica, sans-serif;
      color: #111827;
    }

    .container {
      width: 100%;
      padding: 40px 0;
    }

    .email-box {
      max-width: 560px;
      margin: auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    }

    .header {
      padding: 24px 32px;
      font-size: 18px;
      font-weight: bold;
      border-bottom: 1px solid #e5e7eb;
    }

    .content {
      padding: 32px;
      font-size: 15px;
      line-height: 1.6;
    }

    .btn-wrapper {
      text-align: center;
      margin: 30px 0;
    }

    .btn {
      background-color: #111827;
      color: #ffffff !important;
      padding: 12px 26px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: bold;
      display: inline-block;
    }

    .link-box {
      margin-top: 12px;
      padding: 12px;
      background-color: #f9fafb;
      border-radius: 6px;
      font-size: 13px;
      word-break: break-all;
      color: #374151;
    }

    .footer {
      padding: 24px 32px;
      font-size: 12px;
      color: #6b7280;
      border-top: 1px solid #e5e7eb;
    }
  </style>

</head>

<body>
  <div class="container">
    <div class="email-box">
      <div class="header">
        Verify Your Email
      </div>
  <div class="content">
    <p>Hello ${user.name},</p>

    <p>
      Thank you for signing up. Please confirm your email address by clicking
      the button below.
    </p>

    <div class="btn-wrapper">
      <a href="${token}" class="btn">
        Verify Email
      </a>
    </div>

      <div class="btn-wrapper">
      <a href="${Verificationur}" class="btn">
        Verify Email frontend
      </a>
    </div>
    <p>
      If the button does not work, copy and paste the following link into
      your browser:
    </p>

    <div class="link-box">
      ${token}}
    </div>

    <p>
      This link will expire for security reasons.
    </p>
  </div>

  <div class="footer">
    <p>
      If you did not create this account, you can safely ignore this email.
    </p>
    <p>
      © 2026 Your Company. All rights reserved.
    </p>
  </div>
</div>
  </div>
</body>
</html>
`
return htmlTemplete
}
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql", // or "mysql", "postgresql", ...etc
    }),
    trustedOrigins: [process.env.APP_URL!],
    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                required: false
            },
            phone: {
                type: "string",
                required: false
            },
            status: {
                type: "string",
                defaultValue: "ACTIVE",
                required: false
            }
        }
    },
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: true
    },
    emailVerification: {
      sendOnSignUp:true,
      autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url, token }, request) => {
            console.log(user, "verifical email send")
           try {
             const verificationUrl = `${process.env.APP_URL}/verify-email?token=${token}`
            const info = await transporter.sendMail({
                from: '"sujon bswas" <maddison53@ethereal.email>',
                to: "dev.sujonbiswas@gmail.com,sujonbiswasdev@gmail.com",
                subject: "Hello ✔",
                text: "Hello world?", // Plain-text version of the message
                html: htmltemplete(user,url,token,verificationUrl), // HTML version of the message
            });
           } catch (error) {
            console.log(error)
           }
        },
    },
    baseURL: process.env.BETTER_AUTH_URL, 
    socialProviders: {
        google: { 
             prompt: "select_account consent", 
             accessType: "offline", 
             clientId: process.env.GOOGLE_CLIENT_ID as string, 
             clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        },
    },
});