# Visa Media website

Files:
- index.html: the whole site
- favicon.svg: the round logo mark
- api/contact.js: a small function that emails each contact form to your Gmail (no form service)
- package.json: tells the host to install nodemailer, the email library the function uses

## One-time setup (about 15 minutes)

1. Gmail app password
   - Turn on 2-Step Verification for your Google account if it isn't on yet.
   - Go to https://myaccount.google.com/apppasswords, create one named "Visa Media website", and copy the 16-letter code.
   - This code only lets the site send mail from your Gmail. It is not your real password, and you can delete it any time.

2. Put the site on Vercel (free)
   - Sign up at https://vercel.com (sign in with GitHub or email).
   - Click "Add New... > Project" and upload this folder, or push it to a GitHub repo and import that.

3. Add two environment variables in Vercel (Project > Settings > Environment Variables)
   - GMAIL_USER = hragminas@gmail.com
   - GMAIL_APP_PASSWORD = the 16-letter code from step 1
   Then redeploy.

4. Test: fill in the form on the live site. The email arrives in your Gmail from yourself, with the subject "New enquiry from ...". Hit Reply to answer the person directly.

Your address and code stay on Vercel's server. Neither appears on the public page.
A hidden field catches most spam bots.
