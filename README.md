# Visa Media website

A static site (index.html + favicon.svg) hosted on GitHub Pages, like the portfolio.
The contact form emails your Gmail through a small Google Apps Script (gmail-form.gs). No form service, no server.

## 1. Put the site online (GitHub Pages)
1. On GitHub, open this repo > Settings > Pages.
2. Under "Build and deployment", pick Source: Deploy from a branch, Branch: main, folder / (root). Save.
   - If GitHub says Pages needs a paid plan for private repos: Settings > General > Danger Zone > Change visibility > Public. The code has no passwords in it.
3. In the same Pages screen, type your domain under "Custom domain" and save. Tick "Enforce HTTPS" once it becomes available.
4. At your domain registrar, set these DNS records:
   - A records for @ : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME for www : hrag-design.github.io
   DNS can take up to a few hours.

## 2. Connect the form to your Gmail (about 5 minutes)
1. Go to https://script.google.com signed in to your Gmail, click New project.
2. Delete what's there, paste the contents of gmail-form.gs, save.
3. Deploy > New deployment > type: Web app. Execute as: Me. Who has access: Anyone. Deploy.
4. Google asks you to allow the script to send email as you. Click through (Advanced > Go to project) and Allow.
5. Copy the Web app URL (ends in /exec) and send it to Claude. It goes into FORM_URL in index.html.

Each enquiry arrives in your Gmail from yourself, subject "New enquiry from ...". Reply goes straight to the person.
Your address isn't on the page; only the script URL is. A hidden field catches most spam bots.
