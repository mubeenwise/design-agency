Fieldwork Studio · independent agency website

Local preview
Run a static server from this folder:
  python3 -m http.server 8788 --bind 127.0.0.1
Then open http://127.0.0.1:8788/
The project planner copies/downloads a brief locally. The jobs form deliberately does not transmit data in a local static preview.

Cloudflare Pages
The website is static apart from the optional Pages Function for job applications. To accept applications, deploy with Cloudflare Pages Functions (Git integration or Wrangler), create a D1 database and bind it as APPLICATIONS. Apply migrations/0001_applications.sql. Direct-uploading only the static ZIP will not run the function.

To add an open role, edit assets/jobs.json. Add an item under roles with open:true, title, location, type, compensation, and summary. Keep compensation and hiring details accurate.

Application data
The application endpoint stores name, email, role, portfolio URL and applicant message in the APPLICATIONS D1 database. Configure a retention period, access controls, a contact for deletion requests, and the studio privacy notice before enabling the endpoint. Applicants must be informed of the retention policy.

Pricing
All public package prices are in USD. “+” indicates a starting price pending scoped discovery. Taxes, advertising spend, hosting, subscriptions, travel, recruitment and production expenses are excluded unless explicitly listed. Benchmark figures are third-party Clutch review aggregates, not directly comparable to each Fieldwork fixed package.

Portfolio
The project library contains 27 case studies from the founders’ previous roles and 3 independent concepts. The historical case studies are not represented as work delivered by Fieldwork Studio. The concepts are explicitly labelled and contain no client outcome claims.

Brand note
Fieldwork is retained as the working name because the fieldwork metaphor connects customer evidence with practical delivery. Before public launch, confirm legal name, domain, trademark availability and final founder biographies.
