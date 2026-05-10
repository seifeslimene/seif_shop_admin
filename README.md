# Sanity Clean Content Studio

Congratulations, you have now installed the Sanity Content Studio, an open source real-time content editing environment connected to the Sanity backend.

Now you can do the following things:

- [Read “getting started” in the docs](https://www.sanity.io/docs/introduction/getting-started?utm_source=readme)
- [Join the community Slack](https://slack.sanity.io/?utm_source=readme)
- [Extend and build plugins](https://www.sanity.io/docs/content-studio/extending?utm_source=readme)

## Setup Sanity locally

Use these steps the first time you run this project on your machine.

1. Install Node.js 18+ and npm.
2. Install project dependencies:
   `npm install`
3. Authenticate with Sanity:
   `npx sanity login`
4. Confirm this workspace is linked to the correct Sanity project:
   `npx sanity debug --secrets`
   (project ID should be `gj98n4lj`)

## Run Sanity locally

1. Start the Studio in development mode:
   `npm run dev`
2. Open the local Studio URL shown in terminal (usually `http://localhost:3333`).

Alternative local run command:
`npm run start`

Sanity project (production):
https://www.sanity.io/organizations/oRRq9nhs5/project/gj98n4lj

## Local screenshots

### http://localhost:3333/
![Sanity studio on port 3333](./assets/localhost-3333-desktop.png)
