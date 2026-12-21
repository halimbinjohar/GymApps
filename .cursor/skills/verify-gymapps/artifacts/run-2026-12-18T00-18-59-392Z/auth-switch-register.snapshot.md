# auth-switch-register proof

Feature: `auth` / `auth-switch-register`
Harness: Expo web + Cursor browser
URL: http://127.0.0.1:19006/
Run: run-2026-12-18T00-18-59-392Z

## Before

- Document title: GymApps
- Interactive: `Continue with Google`, email textbox, password textbox, `Sign in`, `Create an account`
- Artifact: `auth-sign-in.png`

## Action

- Clicked button `Create an account` (ref e4)

## After

- Interactive: `Continue with Google`, name (`Your name`), email, password (`At least 6 characters`), confirm (`Repeat the password`), `Start my log`, `Sign in`
- Artifact: `auth-create-account.png`

## Return

- Clicked button `Sign in` (switch link)
- Result: Sign in shell restored — email + password fields, buttons `Sign in` and `Create an account`
- Artifact: `auth-signed-out.png`

## Verdict

`auth-switch-register` passed on Expo web.
