# Resume notifications: Gmail and Vercel setup

The frontend and backend are implemented. Configure the two Gmail variables below to send résumé requests and contact messages to **sowndharyasriram3@gmail.com**. No credentials are stored in this repository. Both routes passed a local mail server test. Gmail inbox delivery still needs to be confirmed.

## 1. Prepare your existing Gmail account

1. Sign in to the Google account for `sowndharyasriram3@gmail.com`.
2. Turn on **2-Step Verification** in Google Account > Security.
3. Open [Google App Passwords](https://myaccount.google.com/apppasswords), create an app password named **Sowndharya Portfolio**, and copy it privately.
4. Use that app password in Vercel below. Do not use your normal Google password or paste either password in chat or GitHub.

Google requires 2-Step Verification for app passwords. Some managed accounts, security-key-only setups and Advanced Protection accounts may not offer them. [Google's official instructions](https://support.google.com/accounts/answer/185833) describe the supported account settings. If an app password is unavailable, another SMTP provider or Google OAuth setup is needed; no account protection should be disabled to bypass this.

## 2. Connect the application to Vercel

1. Open [New Project in Vercel](https://vercel.com/new) and sign in.
2. Import [the portfolio repository](https://github.com/sowndharya-3/Sowndharya-sriram-Portfolio) from GitHub. If it is already connected, open its settings instead.
3. Use **Next.js** with Node.js **22.x**, install command `npm ci`, and build command `npm run build`.
4. Leave **Output Directory** at the framework default. Remove an old `out` override if one exists.
5. In **Project Settings > Environment Variables**, set `SMTP_USER` and `SMTP_PASSWORD` for Production. Host, port and recipient use the defaults shown below. Once the site address is known, set `SITE_URL` to enable indexing and the sitemap.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `sowndharyasriram3@gmail.com` |
| `SMTP_PASSWORD` | Your dedicated Google app password; add privately |
| `NOTIFICATION_EMAIL` | `sowndharyasriram3@gmail.com` |
| `SITE_URL` | Your final HTTPS website origin, such as the actual Vercel address |

Do not add `NEXT_PUBLIC_` to SMTP variables. Redeploy after changing settings. Gmail supplies the sending infrastructure; a custom sending domain is not required for this SMTP setup. The transport uses encrypted SMTP and validates the server certificate. [Nodemailer SMTP documentation](https://nodemailer.com/smtp)

Configure [Vercel Firewall rate limits](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) for POST requests to `/api/resume-request/` and `/api/contact/`. The application has a honeypot and process-local limits, but those counters are not shared between Vercel instances. Choose limits appropriate to the expected traffic and inspect rejected traffic in Vercel before adjusting them.

## 3. Confirm a real notification

1. Open the deployed site and select the single **Resume** button in the header.
2. Enter a test name, an email address you control, and a short message.
3. Submit once. A success message means the SMTP server accepted the notification, not that inbox delivery was independently verified.
4. Check the owner's Gmail inbox and Spam folder for **Resume request from [name]**.
5. Verify that Reply addresses the visitor's email. The notification contains the name, email, optional company and message.
6. Submit the contact form once to confirm **Portfolio enquiry: [subject]** notifications too.

The site has no public email-test endpoint, no arbitrary recipient field, no uploaded attachments and no contact database. The server does not log form contents or credentials. Email is retained according to the sending/receiving mailbox provider's settings.

## Local checks

Copy `.env.example` to an ignored `.env.local` file and enter the app password privately. Then run:

```powershell
npm run check:email
npm run build
npm run preview
```

The authentication check sends no email. When SMTP is unavailable, each form keeps the visitor's input and offers to open a prefilled message. The visitor must send that draft in their email app. The automated tests use delivery stubs and do not send external notifications.

If authentication fails, check the dedicated app password and account access settings. Google revokes app passwords after a Google password change. If delivery is rejected or blocked from the deployment environment, inspect Gmail account security activity or switch to another supported SMTP provider. Never put raw credentials or submitted personal details in logs.

## Resume file and deployment package

The review PDF remains private. Once the final PDF is approved, place it at `public/resume/sowndharya-resume.pdf`, set `NEXT_PUBLIC_RESUME_APPROVED=true`, and rebuild. The form will reveal its download link after a successful request. A public PDF's direct URL is not access-controlled or independently tracked.

The ZIP at `output/deployment/sowndharya-portfolio-deployment.zip` now contains the full Next.js application. It needs a build and server runtime. It replaces the earlier static-only ZIP; upload the source to Vercel through the connected repository, or extract it and deploy with the Vercel CLI.

Public deployment and Gmail authentication require the owner's account setup above. After deployment, confirm receipt with the inbox check in step 3.
