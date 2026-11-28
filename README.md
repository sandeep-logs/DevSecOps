# Sandeep Reddy — DevSecOps Portfolio

Static, zero-dependency portfolio site ready for free hosting on **GitHub Pages** or **Cloudflare Pages**.

## Preview Locally

```powershell
cd "E:\Job Hunt\portfolio"
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Host on GitHub Pages (Recommended)

1. Create a public GitHub repository named `<your-github-username>.github.io` (or `portfolio`).
2. Push this folder:
   ```powershell
   cd "E:\Job Hunt\portfolio"
   git init -b main
   git add .
   git commit -m "Initial portfolio site"
   git remote add origin https://github.com/<your-github-username>/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The included `.github/workflows/deploy.yml` will publish the site automatically.
5. Add the live URL to `E:\Job Hunt\jobscraper\apply_profile.yaml` under `personal.portfolio`.
