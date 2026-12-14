# Gmail notifications on the existing Vercel portfolio

The contact and résumé forms use Nodemailer in Next.js Node.js routes. Both wait for SMTP to accept the configured recipient before returning HTTP 202. No additional mail service, custom sending domain or database is required.

## Production settings

1. Open the [Vercel dashboard](https://vercel.com/dashboard) and select the existing portfolio. Check that the linked repository is [sowndharya-3/Sowndharya-sriram-Portfolio](https://github.com/sowndharya-3/Sowndharya-sriram-Portfolio) and the production branch is `main`. Keep the current domain.
2. In **Settings → Environment Variables**, select **Production**. Add or edit the following five keys. Set the password as **Sensitive** and enter it only in Vercel. Keep all SMTP variables server-side.

| Key | Production value |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | `sowndharyasriram3@gmail.com` |
| `SMTP_PASSWORD` | The dedicated Google App Password |
| `NOTIFICATION_EMAIL` | `sowndharyasriram3@gmail.com` |

3. Save the values. Keep the existing Next.js preset and automatic output directory. Both endpoints use Node.js and require a server runtime. Keep any existing approved `SITE_URL` unchanged.
4. In **Deployments**, find the latest production build of the intended commit. Select **… → Redeploy**, target **Production**, and wait for **Ready**. If the commit has not yet deployed, deploy that revision of `main` in this same project. Check the commit and domain on the deployment details page.

Gmail sends from the authenticated account and the server strips grouping spaces from the app password. No `SMTP_FROM`, `SMTP_PASS` or `CONTACT_EMAIL` setting is needed. Do not use the ordinary Google password, browser-exposed variables, GitHub files or chat. Port 465 uses implicit TLS with certificate verification. See [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables), [redeploying](https://vercel.com/docs/deployments/managing-deployments) and [Vercel SMTP support](https://vercel.com/kb/guide/serverless-functions-and-smtp).

## Production rate limiting

The API checks the origin, body size, fields, honeypot, email address and message length. Each warm instance limits submissions per endpoint to five per IP, three per email and 50 total over 15 minutes. Repeated requests with the same ID and payload share one delivery attempt on that instance. Successful IDs are cached for up to 24 hours. Cold starts and separate instances have independent counters. Every retry of an ID uses the same email Message-ID, but an interrupted SMTP connection can leave the outcome uncertain.

For a shared limit across functions, open **Firewall → Configure → Add New Rule** on the existing project. Match POST requests whose path is either `/api/contact/` or `/api/resume-request/`. Choose **Rate Limit**, group by IP, set a fixed window of five requests per ten minutes and return HTTP 429 when exceeded. Review and publish only if the rule is included at no extra cost. Keep existing rules intact. See [Vercel Firewall rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) for plan limits.

## Confirm delivery

1. Open the existing production domain in a fresh session. Confirm the SS intro plays once and a refresh goes straight to the page.
2. Submit the contact form once using the name **Portfolio Test**, a reply address you control, a subject and a message of at least 10 characters. Company is optional.
3. Check for HTTP 202 on `POST /api/contact/` and the success message. A 503 means delivery could not be confirmed. The visitor's input remains available with a link to open a draft.
4. Check the target Gmail inbox and Spam folder for **New Portfolio Enquiry — Portfolio Test**. Confirm the submitted details, timestamp in IST and message. Verify both Reply and **Reply to Enquiry** address the visitor without sending a reply. Record SMTP acceptance and inbox receipt separately.
5. The single résumé control uses `/api/resume-request/` and sends **Resume request from [name]**. The review PDF stays private until the approved file is installed at `public/resume/sowndharya-resume.pdf` and the existing release flag is enabled in a new build.

## Diagnostics

Only fixed status codes are logged. For `mail_not_configured`, check the key names, Production scope and deployment revision. For `mail_send_failed`, verify the sending account and its current app password in Vercel. A Google password change can revoke app passwords. See [Google's instructions](https://support.google.com/accounts/answer/185833).

`npm run check:email` checks authentication only when SMTP settings are already available in a private server environment. Local tests work without the production password. The deployment ZIP contains the application source and a placeholder environment example. Keep production secrets in Vercel.
