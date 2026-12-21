# Auth (sign in / register / sign out)

Auth is the gate before any tab. A signed-out user sees Sign in or Create account; a successful email sign-in or register lands on Today with a Hello greeting; Sign out returns to Sign in.

## Sub-features

- `auth-sign-in-screen` shows the Sign in shell with email fields and Google affordance.
- `auth-switch-register` opens Create account from Sign in and returns via Sign in.
- `auth-register-email` creates a Firebase user with name/email/password and lands on Today.
- `auth-sign-in-email` signs in an existing email user and lands on Today.
- `auth-sign-out` returns from Profile to Sign in.
- `auth-validation` shows inline errors for empty fields without calling Firebase.

## How to get to it (user POV)

- Cold start while signed out → Sign in.
- On Sign in, choose `Create an account` → Create account.
- On Create account, choose `Sign in` → Sign in.
- After sign-in, tab `Profile` → `Sign out`.

## Driving it with browser

Preconditions:

- Doctor reports the verification URL healthy.
- Browser is on that URL.
- Signed out (`Sign in` title visible). If the signed-in account is a throwaway verification account, complete `auth-sign-out` first. Do not sign out the user’s personal account.

- **Open Sign in.** Navigate to the instance URL. Snapshot shows title `Sign in`, motives `Show up` / `Log sets` / `Come back`, `Continue with Google`, `or use email`, fields `Email` and `Password`, button `Sign in`.
- **Validation.** Click `Sign in` with empty fields. Error text `Enter your email and password.` appears.
- **Switch to register.** Click `Create an account`. Title becomes `Create account`; fields include `Name`, `Email`, `Password`, `Confirm password`; primary button `Start my log`.
- **Switch back.** Click `Sign in` (switch link). Title `Sign in` returns.
- **Register (optional full proof).** Fill `Name` (`Verify Bot`), `Email` (unique throwaway), `Password` and `Confirm password` (≥ 6 chars). Click `Start my log`. **First session** home: `Hello,` + name, lead *This is your first session…*, no `Last time`.
- **Sign in email (optional).** From Sign in, fill known `GYMAPPS_VERIFY_EMAIL` / `GYMAPPS_VERIFY_PASSWORD`, click `Sign in`. **Today (returning)** when the account is not flagged first-session: `Hello,` without that first-session lead (demo week history may show).
- **Sign out.** Tab `Profile` → click `Sign out`. `Sign in` title is visible again.
- **Proof.** Save screenshots: starting `Sign in`, after `Create an account`, and after sign-out (or after successful Today landing). Paths under `artifacts/<runId>/` e.g. `auth-sign-in.png`, `auth-create-account.png`, `auth-signed-out.png`.

## Gotchas

- Prior browser session may already be signed in — always snapshot first.
- Google on this harness is web popup / provider config sensitive; default journeys use email only. Never click `Continue with Google` during email journeys — a blocked popup leaves `Allow the Google window, then try again.` on Sign in.
- `auth/email-already-in-use` means pick a new throwaway address; do not weaken the journey.
- Firebase misconfig shows `Firebase did not start. Check the keys.` — fix config, do not mock auth for UI proof.
- Register button busy label is `Creating account…`; Sign in busy label is `Signing in…`.
