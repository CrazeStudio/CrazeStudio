# CrazeStudio
CrazeStudio is an independent technology and software development studio focused on building creative digital experiences, practical tools, and innovative software. We explore ideas, experiment with technology, and develop solutions designed to make digital experiences more useful, accessible, and enjoyable.

**For more visit:** [crazestudio.pages.dev](https://crazestudio.pages.dev/)

### Deploying with Cloudflare Pages

The `wrangler.jsonc` file configures this project as a static Cloudflare Pages site and sets `pages_build_output_dir` to `.` (the repository root). The site is plain HTML, CSS, and JavaScript; it does not generate a `dist/` directory or require a build step.

Connect `CrazeStudio/CrazeStudio` to Cloudflare Pages and use these settings:

- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `.`

If using a custom deploy command instead of Cloudflare's normal Git integration build settings, deploy the repository root:

```bash
npx wrangler pages deploy . --project-name=crazestudio --branch=main
```

**Do not use `./dist`** unless a build process is added that actually creates that directory. For a custom domain, add it in the Pages project settings; its DNS zone must be managed by Cloudflare.

### Thanks For Visiting
