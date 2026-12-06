# dgtlwork

A responsive React landing page for a digital studio, built with Vite and Tailwind CSS.

## Getting started

Install Node.js 20 or newer, then run:

```sh
npm install
npm run dev
```

Run `npm run build` to create a production build, and `npm run preview` to preview it locally.

The appointment page accepts requests for tomorrow or later in the visitor's local time zone, with times from 8:00 AM through 4:00 PM in 30-minute increments. Requests are sent through Web3Forms, not an email app. The requested time is not a confirmed booking; there is no availability calendar or automatic scheduling.

## Set up appointment emails

1. Create a Web3Forms access key at https://web3forms.com/ using the email address where requests should be delivered.
2. Copy `.env.example` to `.env.local` and set `VITE_WEB3FORMS_ACCESS_KEY` to the key. Restart the development server after changing it.
3. Configure the same environment variable on your hosting provider before building or deploying. Test a submission and confirm it arrives in your inbox.

The key is included in the browser build; it is not a secret. Web3Forms receives the submitted details, so review its privacy practices and update your site's privacy notice as appropriate.

## Project structure

- `src/main.jsx` starts the app; `src/App.jsx` defines its routes.
- `src/pages/` contains the home, appointment, and not-found pages. The home page's sections and service content are in `HomePage.jsx`.
- `src/components/` contains shared navigation, footer, branding, icons, and the appointment form.
- `src/styles.css` contains the site's shared and page styles.

## Deploy to Vercel

1. Push this project, including `vercel.json`, to a Git provider supported by Vercel.
2. In [Vercel](https://vercel.com/new), import the repository as a new project. Select the Vite framework preset if it is not detected. The build command is `npm run build` and the output directory is `dist`.
3. Before deploying, add `VITE_WEB3FORMS_ACCESS_KEY` under the project's environment variables for Production and, if desired, Preview. Use the access key created above. Without it, the appointment form cannot send requests. Environment variable changes apply to new deployments, so redeploy after changing one.
4. Deploy and open the provided `vercel.app` address. Check the home page and open and refresh `/appointment` directly. Submit a test request and verify that it reaches your inbox.

Vercel uses `vercel.json` to serve the app for client-side routes. Existing `/appointment.html` links redirect to `/appointment` in the browser. Unknown routes display the app's not-found page; because this is a client-side app, the initial HTTP response for those routes is still `200`.

## Connect a Porkbun domain

Vercel hosts the site; Porkbun can remain your registrar and DNS provider.

1. In Vercel, open the project's **Settings > Domains** and add your domain. If you want both the root domain and `www`, add both and choose your preferred domain for the redirect.
2. If Porkbun is your authoritative DNS provider, open the domain's DNS records in Porkbun. Add the records Vercel shows for each hostname: typically an **A** record for the root and a **CNAME** record for `www`. Use the exact values shown in Vercel, including any verification TXT record it requests. If DNS is managed elsewhere, make these changes at that provider instead.
3. Remove or replace conflicting website records for the same hostnames as needed. Preserve unrelated records, especially MX and email-related TXT records; changing nameservers is not required.
4. Wait for DNS propagation and check that both domains show as configured in Vercel and HTTPS works. Visit the preferred domain, test its redirect, refresh `/appointment`, and submit a test request.

See [Vercel's custom domain guide](https://vercel.com/docs/domains/working-with-domains/add-a-domain) for current DNS and verification instructions.
