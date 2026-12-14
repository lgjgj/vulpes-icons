# Security

Icons are drawn into pages as SVG markup, so a hostile icon could try to sneak script or styles into a page. Every icon
is checked against a strict whitelist before it is built or reviewed (`packages/core/src/safe.ts`), and the review bot
never runs code from a pull request.

If you find a way around this, or any other security problem in the packages, the website or the workflows, please
report it privately: open the repository's **Security** tab and choose **Report a vulnerability**. Please do not open a public
issue.

Only the latest release of each package is supported.
