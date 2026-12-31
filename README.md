# Thunder Studios website: publishing guide

This folder is the complete Thunder Studios website (Home, About, Get in Touch,
the Know More popup and every image), ready to publish on Vercel. No coding is needed.

## Publish it on Vercel (first time)

1. Unzip `thunder-studios-website.zip` on your computer. You get a folder with
   `index.html` inside it.
2. Go to **https://vercel.com/signup** and create a free account (signing up with
   Google or email is fine).
3. Go to **https://vercel.com/drop**.
4. Drag the whole unzipped folder onto the page. (You can also drag the `.zip` file itself.)
5. Choose your team (your personal account), name the project `thunder-studios`,
   and click **Deploy**.
6. After a few seconds Vercel shows a live address such as
   `thunder-studios.vercel.app`. Open it to check your site.

## Use your own domain (for example thunderstudios.in)

1. In Vercel, open the project, then **Settings → Domains**.
2. Type your domain and click **Add**.
3. Vercel shows one or two DNS records. Add them in the control panel of the company
   you bought the domain from (GoDaddy, Hostinger, BigRock and so on).
4. Wait until Vercel shows a green tick. This can take from a few minutes to a few hours.
   HTTPS (the padlock) is set up automatically.

## Change settings later: `config.js`

Open `config.js` in any text editor (Notepad on Windows, TextEdit on Mac). It has three things:

- `formEndpoint`: where form messages are sent (see below).
- `links`: your Instagram, LinkedIn and Facebook profile addresses.

Type the address between the quotes, save the file, then publish again (see "Update the site").

## Make the forms actually send enquiries

The Get in Touch form and the "Submit RFP / Script" form need an outside service to
deliver messages to your inbox. Until one is added, both forms say **"Not sent"** and
ask visitors to email info@thunderstudios.in, so no enquiry is ever silently lost.

To switch them on with Formspree (free plan available):

1. Create an account at **https://formspree.io** with the email address that should
   receive enquiries.
2. Click **New Form**, name it "Thunder Studios website", and copy its address. It
   looks like `https://formspree.io/f/abcdwxyz`.
3. Paste it into `config.js`: `formEndpoint: "https://formspree.io/f/abcdwxyz",`
4. Publish the site again.
5. Send a test message from your live site and confirm it in your inbox. Formspree
   asks you to confirm the very first message.
6. In Formspree, turn on spam protection for the form.

Other services that accept the same setup: Getform, Basin, or your own server.

## Update the site

1. Open your project on https://vercel.com.
2. Drag the updated folder onto the project page. Vercel publishes it as the new version.

## What is in this folder

| File / folder | What it is |
| --- | --- |
| `index.html` | The page itself |
| `styles.css` | All the design: colours, fonts, spacing, animations |
| `app.js` | The website's interactive code, pre-built |
| `config.js` | Your settings: form address and social links |
| `img/` | All 54 website images |
| `vendor/` | React, the library the site runs on (included, so nothing loads from other sites except Google Fonts) |
| `favicon.png`, `apple-touch-icon.png` | The browser tab and phone home-screen icon |
| `vercel.json` | Vercel settings: fast image caching and basic security headers |
| `source/app.jsx` | The readable source code, for a developer. It is not uploaded to the live site. |
