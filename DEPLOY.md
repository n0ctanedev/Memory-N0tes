# Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. In repository settings, open **Pages**.
2. Set the deployment source to **GitHub Actions**.
3. Push to `main` or run **Deploy Memory N0tes** manually from Actions.

The workflow builds with `SITE_URL=https://n0ctanedev.github.io` and `BASE_PATH=/memory-n0tes`. Update both values if the hosting URL or repository path changes.


## Cloudflare Web Push setup

The repository includes the Cloudflare Worker source and its deployment workflow. The Worker is not live until it has been provisioned in your Cloudflare account.

After merging the integration, from a local clone run:

~~~sh
npx @n0ctanedev/starlight-n0ct pwa push setup
~~~

The CLI reads the Astro `site` and `base`, GitHub repository, deployment workflow and branch, and project author metadata to prefill its prompts. Accept the detected values unless this site is being deployed differently. The expected defaults are:

- Site URL: `https://n0ctanedev.github.io/memory-n0tes/`
- Repository: `n0ctanedev/memory-n0tes`
- Deployment workflow: `.github/workflows/deploy.yml`
- Deployment branch: `main`
- Worker name: `memory-n0tes-push`

The command authenticates Wrangler, creates the subscription KV namespace and delivery queues, generates VAPID/webhook secrets, deploys the Worker, writes its public endpoint to `n0ct.config.mjs`, and registers the GitHub `workflow_run` webhook when `gh` is authenticated with repository-hook permissions.

If the CLI cannot register the webhook, add one under **Settings → Webhooks**:

- Payload URL: `https://YOUR-WORKER.workers.dev/webhook`
- Content type: `application/json`
- Secret: the generated webhook secret
- Event: **Workflow runs** only

Add these repository Actions secrets to enable automatic future Worker deployments:

- `CLOUDFLARE_API_TOKEN`: token with Workers Scripts Edit, Workers KV Storage Edit, and Queues Edit permissions.
- `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID.

The first successful Worker scan records the existing Blog feed as a baseline. To test delivery, install/open the PWA, grant notification permission, then publish a **new** Blog post after the baseline has been recorded. Existing posts are not sent retroactively.
