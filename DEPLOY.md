# Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. In repository settings, open **Pages**.
2. Set the deployment source to **GitHub Actions**.
3. Push to `main` or run **Deploy Memory N0tes** manually from Actions.

The workflow builds with `SITE_URL=https://n0ctanedev.github.io` and `BASE_PATH=/Memory-N0tes`. Update both values if the hosting URL or repository path changes.
