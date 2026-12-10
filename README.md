# GDMarketing

The static site is in `public/`. To preview it locally, run `python3 -m http.server 8788 --directory public`.

## Cloudflare Pages

Import `mubeenwise/design-agency` in Workers & Pages. Choose the `main` production branch, no framework preset, no build command and `public` as the build output directory. Leave the root directory at the repository root.

The job application function is optional and requires a Cloudflare D1 database bound as `APPLICATIONS`. See README.txt for application configuration. The project planner creates downloadable briefs.

## Illustration and motion benchmark

Use the [homepage services carousel](public/index.html#featured-services) as the reference for new illustrations and motion. The [shared artwork styles](public/assets/service-illustration.css) and [motion behavior](public/assets/service-illustration.js) serve both the carousel and the individual service pages.

- Keep the page on its neutral background. Use a light dotted field, dashed orbital rings, and a single brand blue signal inside the artwork.
- Use a recognizable motif for each service, such as a magnifier for research or a funnel for growth. Reuse the same illustration and movement on the homepage and detail page. The isometric board is one motif within the shared dotted and orbital frame.
- Pair the illustration with the shared type scale and meaningful copy. The heading, action, outcome, and deliverables should tell the same story as the art.
- Animate on a deliberate action. Use roughly 450–650 ms for the board, signal, and ring to settle. Keep pointer response small and avoid autoplay.
- Offer clear controls on touch and keyboard. Make the same content usable with reduced motion, and keep a link to the full list.
