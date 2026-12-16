# John Rumiriwanjiku — Portfolio

A responsive personal developer portfolio built with React and Vite, designed for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Add your profile photo

1. Add your image to `public/profile.jpg`.
2. In `src/main.jsx`, find the `.photo-placeholder` block inside `.photo-frame`.
3. Replace that block with:

```jsx
<img className="profile-photo" src="/profile.jpg" alt="John Rumiriwanjiku" />
```

4. Add this CSS to `src/styles.css`:

```css
.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

## Deploy to GitHub Pages

1. Create a GitHub repository named **Rumiri70.github.io** (the name must match your GitHub username).
2. Push this project to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The included workflow builds the Vite app and deploys it automatically.
6. Your site will be available at `https://rumiri70.github.io/`.

## Personal details to verify before publishing

- Replace the email placeholder `hello@johnrumiri.com` with your preferred public email address.
- Add your profile photo as described above.
- Review project descriptions and only retain work you are comfortable making public.
- Add any additional projects, dates, certifications or project links you want featured.

## Tech

React · Vite · Lucide React · CSS · GitHub Actions
