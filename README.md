# Secure Password Generator

A free, open-source, browser-based password generator developed by **Am Developer**.

**Website:** [Password Generator](https://amdeveloper.site/projects/password-generator.html)

## Features

- Customizable password length from 8 to 128 characters, defaulting to 20.
- Uppercase letters, lowercase letters, digits and special symbols.
- Optional exclusion of visually similar characters (O, 0, I, l, 1).
- At least one character from every selected category.
- Cryptographic randomness using Web Crypto's `crypto.getRandomValues()`.
- Rejection sampling to avoid modulo bias and ensure uniform sampling among passwords satisfying the selected categories.
- Masked password display, show/hide, clipboard copy and clear controls.
- Responsive design, Am Developer branding and SEO metadata.

## Usage

1. Open `password-generator.html` in a modern browser using HTTPS or a trusted local context.
2. Choose a password length and character categories.
3. Select **Generate Password**.
4. Copy the generated password into a trusted password manager.

Use at least 16 random characters when supported, unique passwords for each account, and multi-factor authentication.

## Privacy and security

Generation takes place locally. This page does not send generated passwords to a server, use persistent password storage or load third-party JavaScript. The brand image is retrieved from Am Developer's website. Passwords are masked by default and cleared when settings change or the page is left. Clearing the page does not clear operating-system clipboard history or guarantee erasure from memory.

This tool requires a secure browser context and Web Crypto. The security of generated passwords also depends on the browser, operating system, hosting environment and any installed extensions. No security audit has been performed.

## Technology

HTML5, CSS3 and vanilla JavaScript. No backend, dependencies or installation required.

## Tests

With Node.js 18 or newer:

```bash
node --test tests/password.test.cjs
```

Tests extract the generator directly from the HTML and use Node's Web Crypto implementation.

## Deployment

Upload `password-generator.html` to `public_html/projects/` and serve it over HTTPS. No shared index page is required.

## License

MIT — see [LICENSE](LICENSE). Am Developer branding is not granted under the code license.
