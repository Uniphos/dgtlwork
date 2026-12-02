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

Deploy the contents of `dist` and configure your host to serve `index.html` for client-side routes, including `/appointment`, so direct links and refreshes work. Existing `/appointment.html` links redirect to `/appointment` when the host uses this fallback.
