# Run locally
1. Open `index.html` in a browser (or run `python3 -m http.server` here and visit http://localhost:8000). Internship duration options are on `programs.html`; applications are submitted from `apply.html`.
2. The About section photo is `assets/images/about-team-office.jpg`. Destination photos are compressed WebP files in `assets/images/destinations/`; their Pexels source links are recorded in the page markup/data.
   The homepage hero uses compressed WebP images from Unsplash photo `photo-1486406146926-c627a92ad1ab`; the application page uses separate desktop and mobile crops of photo `photo-1521737711867-e3b97375f902`. Both are under the [Unsplash License](https://unsplash.com/license).
3. Edit the brand name, email, phone, WhatsApp number and address in `site-config.js`.
4. Set up form delivery with Web3Forms: create an access key and enable file attachments on Web3Forms Pro. In PowerShell, run `$env:WEB3FORMS_ACCESS_KEY = "your-access-key"; node setup-form-config.js`, then deploy the generated, gitignored `form-config.js` with the site. Configure the environment variable in your deployment workflow and run the script there as well. The Web3Forms access key is designed for browser use and is visible in the delivered site; do not use a private API secret.
5. The application form on `apply.html` validates PDF CVs up to 5 MB and submits multipart data to Web3Forms. Complete the marked placeholders in `privacy-policy.html` before publishing.
6. Search for `EDIT` / `PLACEHOLDER` in `index.html` and `script.js` to set stats and testimonials.
