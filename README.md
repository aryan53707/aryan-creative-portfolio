# Aryan Shandilya — Creative Portfolio

A responsive Next.js portfolio starter for a Video Editor + Graphic Designer.

## What's included
- Premium dark visual style with glass panels and blue/purple accents
- Responsive navigation and mobile menu
- About, services, selected work, skills, process and contact sections
- Project filters for Video Editing and Graphic Design
- Contact form validation with a `mailto:` fallback
- SEO metadata and accessible labels
- Clearly marked placeholder projects and contact details

## Before publishing: personalize these details
Open `app/page.tsx` and search for:
- `Aryan Shandilya` — your display name
- `your-email@example.com` — replace with your real email in BOTH places
- Social links — replace Instagram and YouTube URLs with your own profiles
- Project titles/descriptions — replace demo placeholders with your actual work
- Availability text — update when your freelance availability changes

The project cards currently use abstract CSS artwork, not real client work. Replace them with your own thumbnails and video links when ready. Do not present the demo project descriptions as completed client projects.

## Run on a laptop
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Open Terminal inside VS Code.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

To make a production build, run `npm run build`.

## Publish free with Vercel
1. Create a GitHub account at https://github.com/ and a Vercel account at https://vercel.com/.
2. Create a new GitHub repository and upload the extracted project files.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Keep the detected Next.js settings and click **Deploy**.
5. Vercel will provide a public `*.vercel.app` address.

Free-plan limits and terms can change. Check the provider's current plan before publishing.

## Can I edit it on Android?
Yes, but the easiest workflow is to use a laptop for code changes and use Android to preview the published site. On Android, you can also edit files using a code editor app or GitHub's web interface, but first-time setup is simpler on a laptop.

## Contact form note
The form validates the fields and opens the visitor's default email app using `mailto:`. It does not silently send or store messages. Replace `your-email@example.com` before publishing. For a true website form that submits without opening an email app, connect a form backend such as Formspree or a custom API later.
