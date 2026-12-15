# CrazeStudio
CrazeStudio is an independent technology and software development studio focused on building creative digital experiences, practical tools, and innovative software. We explore ideas, experiment with technology, and develop solutions designed to make digital experiences more useful, accessible, and enjoyable.

**For more visit:** [crazestudio.dpdns.org](https://crazestudio.dpdns.org/)

### Deploying with Cloudflare Pages

The `wrangler.jsonc` file declares this as a Cloudflare Pages project and sets the static output directory to the repository root. Create a Pages project in Cloudflare and connect it to `CrazeStudio/CrazeStudio`. Use these build settings:

- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `.`

The site is plain HTML, CSS, and JavaScript, so Cloudflare Pages can serve the repository root directly without a build step. Add a custom domain in the Pages project settings if needed; its DNS zone must be managed by Cloudflare.

### Thanks For Visiting
