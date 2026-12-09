# Fieldwork Studio

The static site is in `public/`. To preview it locally, run `python3 -m http.server 8788 --directory public`.

## Cloudflare Pages

Import `mubeenwise/design-agency` in Workers & Pages. Choose the `main` production branch, no framework preset, no build command and `public` as the build output directory. Leave the root directory at the repository root.

The job application function is optional and requires a Cloudflare D1 database bound as `APPLICATIONS`. See README.txt for application configuration. The project planner creates downloadable briefs.
