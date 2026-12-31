# Yash Magar — Black & Gold Portfolio

A responsive personal portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the project folder.
2. Open the folder in VS Code.
3. Open `index.html` with the Live Server extension, or use any local static server.

## Add your profile photo
Copy your photo into `assets/images/` and name it `profile.jpg`.
The hero section will automatically show it. A placeholder is displayed if the image is not present.

## GitHub repository integration
The GitHub section reads public repositories from the GitHub REST API.
The current username is set in `js/github.js`:
`Yashmagar-8329009133`

If that is not the exact GitHub username, update `GITHUB_USERNAME` in that file and the profile links in `index.html`.

## Personal details to update before publishing
Search in `index.html` for:
- `yashmagar888@gmail.com` and replace it with your professional email.
- Review project descriptions, dates, education and experience for accuracy.
- Add real project repository links when you create/upload each repository.
- Add certificates to `assets/certificates/` if you want to link or display them.

## Publish
You can publish the static website free using GitHub Pages:
1. Create a GitHub repository, for example `yash-portfolio`.
2. Upload the contents of this folder (not the parent folder).
3. Open repository Settings → Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select `main` and `/ (root)`, then Save.
6. GitHub will provide your live website URL after deployment.

No backend is required for this static portfolio. The contact email currently uses a `mailto:` link; a working form submission needs a form service or backend.
