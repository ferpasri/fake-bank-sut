# Demo Bank

Static banking system under test (SUT) for TESTAR. All accounts and transactions are fictional. No backend or external dependencies.

## Demo credentials

- Username: `john`
- Password: `demo`

Do not enter real credentials.

## GitHub Pages

1. Upload `docs/` and `README.md` to a public GitHub repository.
2. Open Settings > Pages.
3. Select Deploy from a branch, `main`, and `/docs`.
4. Save and open the published URL.

Login page: `https://<owner>.github.io/<repository>/parabank/index.htm`.

## Local (optional)

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8080/.

## Test fixtures

- Login and account transactions.
- Cookie preferences: `parabank/cookies.htm`.
- Suspicious link: `parabank/oracle-index.htm`.
- Intentional console error and missing image alt attribute: `parabank/overview.htm`.
- Scrollable services page and site map: `parabank/services.htm`.

Login uses sessionStorage; cookies are set by JavaScript. No real authentication. The full TESTAR suite has not been validated.
