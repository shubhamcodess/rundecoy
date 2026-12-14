---
title: Company sign-in (SSO)
section: Operate
order: 3
summary: Let people sign in with your identity provider (Okta, Microsoft Entra, Google, Keycloak or any OpenID Connect provider).
---

# Company sign-in (SSO)

With company sign-in, people open Decoy, click **Sign In with SSO**, sign in on your company's
login page, and come back signed in. Decoy works with any identity provider that supports
**OpenID Connect (OIDC)**, which includes Okta, Microsoft Entra ID, Google Workspace, Keycloak,
Auth0, Ping and OneLogin.

The operator token keeps working as a fallback, so you can never lock yourself out.

## Before you start

- **Token sign-in and a master key.** The [one-command install](docker-compose.md) has both. On
  other setups, set `auth.mode = token` and `secrets.master_key_file`.
- **The right public address.** Decoy builds its redirect URL from `public_url`
  (`APP_PUBLIC_URL`). The one-command install sets it to `https://<DOMAIN>`. If people reach
  Decoy at another address (another port or a load balancer name), set `APP_PUBLIC_URL` to that
  address, or your provider will reject the redirect.
- **HTTPS for the provider.** The issuer URL must be `https://`. Plain `http://` is accepted only
  for `localhost`, for testing.

## Set it up

1. In Decoy, open **Settings → Company Login** and copy the **Redirect URL**. It looks like
   `https://decoy.acme.com/auth/sso/callback`.
2. In your identity provider, create a **web application** (OIDC, authorization code flow) and
   register the redirect URL. Note the **issuer URL**, **client ID** and **client secret**.
3. Back in Decoy, fill in:

   | Field | What to enter |
   |---|---|
   | Issuer URL | Your provider's issuer, for example `https://acme.okta.com` |
   | Client ID | From the application you created |
   | Client Secret | From the application you created. Stored encrypted; never shown again |
   | Allowed Email Domains | Who may sign in, for example `acme.com, acme.co.uk` |

4. Click **Save**. Decoy checks that the provider answers before saving.
5. Click **Try Sign-In** to test it in a new tab. The sign-in page now shows **Sign In with SSO**.

To change the settings later, edit them and save; leave **Client Secret** empty to keep the
saved one. **Turn Off** removes company sign-in.

### Provider notes

| Provider | Create | Issuer URL |
|---|---|---|
| **Okta** | Applications → Create App Integration → OIDC → Web Application. Add the redirect URL as a *Sign-in redirect URI*. Assign the people or groups who may use it. | `https://<your-org>.okta.com` (or your custom authorization server's issuer) |
| **Microsoft Entra ID** | App registrations → New registration → Web platform, redirect URI = the redirect URL. Then Certificates & secrets → New client secret. Add the `email` optional claim (Token configuration). | `https://login.microsoftonline.com/<tenant-id>/v2.0` |
| **Google Workspace** | Google Cloud console → APIs & Services → Credentials → Create OAuth client ID → Web application; add the redirect URL as an *Authorized redirect URI*. | `https://accounts.google.com` |
| **Keycloak** | Clients → Create client → OpenID Connect, *Client authentication* on, *Standard flow* on; set *Valid redirect URIs* to the redirect URL. Credentials tab has the secret. | `https://<keycloak-host>/realms/<realm>` |

The provider must include the person's **email** in the ID token and mark it verified (most do by
default when the `email` scope is requested, which Decoy does).

## How it works

```mermaid
sequenceDiagram
    participant B as Browser
    participant D as Decoy
    participant P as Identity provider
    B->>D: Sign In with SSO (/auth/sso/login)
    D->>B: Redirect to provider (code flow + PKCE, state, nonce)
    B->>P: Sign in
    P->>B: Redirect back with a code (/auth/sso/callback)
    B->>D: code + state
    D->>P: Exchange the code (client ID + secret, PKCE verifier) over HTTPS
    P->>D: ID token
    D->>D: Check issuer, audience, expiry, nonce, verified email, allowed domain
    D->>B: Signed-in session; open the console
```

- The flow's state, nonce and PKCE verifier are kept in a signed cookie that lasts ten minutes,
  so any server in a multi-server install can finish the sign-in.
- The ID token comes straight from the provider's token endpoint over verified HTTPS, so its
  issuer is proven by TLS, as the OIDC standard allows (OpenID Connect Core 1.0, section
  3.1.3.7, step 6). Decoy still checks the issuer, the audience (your client ID), expiry, the
  nonce, that the email is verified, and that its domain is allowed.
- Success gives the same 12-hour session as signing in with the operator token.
- Every company sign-in, and every change to these settings, is written to the server log as an
  `audit` line with the person's email.

## Who can sign in, and what they can do

Anyone whose provider confirms a verified email on an **allowed domain** can sign in. Your
provider decides who may use the application (for example by assigning it to groups in Okta or
Entra), so use that to limit access to the right people.

Today everyone who signs in has full access to the console. **Roles** (for example read-only
viewers), **SAML**, and counting signed-in people as licence **seats** are planned.

## When sign-in fails

After a failed attempt the sign-in page explains why:

| Message | Cause and fix |
|---|---|
| Sign-in was cancelled at your company's login page. | The person cancelled, or the provider refused them (for example not assigned to the app). Assign them in the provider. |
| That sign-in took too long or came from another browser. | More than ten minutes passed, or the flow was started elsewhere. Try again from the same browser. |
| Your email domain is not allowed to sign in here. | Add the domain under **Allowed Email Domains**. |
| Your company login did not share a verified email address. | Make sure the provider includes a verified `email` claim (Entra: add the optional `email` claim). |
| Your company's login page could not be reached. | Check the issuer URL, and that the Decoy server can reach the provider over HTTPS. |
| Your company login did not confirm the sign-in. | The client ID or secret is wrong, or the redirect URL registered at the provider differs from the one in Settings. |
| Your company login sent an answer that did not check out. | Issuer, audience, nonce or expiry did not match. Check the issuer URL and the server's clock. |

The server log has the detail (`company sign-in failed`, with a reason).

## Security notes

- The client secret is encrypted with the master key before it is stored, and is re-encrypted
  when you [rotate the master key](secrets-and-master-key-rotation.md). The API never returns it.
- Settings can only be changed by someone already signed in.
- The sign-in page learns only whether company sign-in is on (`GET /auth/sso`); nothing about
  your provider is disclosed to people who are not signed in.

## API

| Method and path | Who | Purpose |
|---|---|---|
| `GET /api/v1/sso` | signed in | Current settings (never the secret), whether it is available, the redirect URL |
| `PUT /api/v1/sso` | signed in | Save `issuer`, `client_id`, `client_secret` (optional when already saved), `allowed_domains` |
| `DELETE /api/v1/sso` | signed in | Turn company sign-in off |
| `GET /auth/sso` | anyone | `{"enabled": true \| false}` for the sign-in page |
| `GET /auth/sso/login` | anyone | Starts a sign-in (redirects to the provider) |
| `GET /auth/sso/callback` | anyone | Where the provider sends people back |
