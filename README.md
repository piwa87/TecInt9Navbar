
## ITU Technical Interaction Design Fall 2021 | Group 9
##
##
## Lea Hannah Krivaa
## Amanda Munk Johnsen
## Piotr Wasilewski
##
##
## --------------------------------------------------


## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm start` to open the Vite dev server on port 3000.
The app connects to the configured Back4App backend. Use test data for local development.

- `npm test` runs the role navigation tests with a mocked API.
- `npm run build` creates the production site in `build/`.
- `npm run preview` serves the production build locally.
- `npm audit` checks the locked dependency tree for known vulnerabilities.

## Dependency maintenance

Dependabot checks npm weekly and groups minor and patch updates. Security updates
are grouped separately when enabled in GitHub. Review changes and run the tests
and production build before merging.

Parse 8.7.2 pins ws 8.23.0. The scoped override keeps it on a patched 8.x release.
Remove the override once Parse resolves to a safe version without it and verify
with `npm ls ws` and `npm audit`.
