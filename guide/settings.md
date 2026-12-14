---
title: "Console: Settings"
section: Console
order: 9
summary: General deployment info, uploading a licence, feature flags, approval channels, and your session.
---

# Console: Settings

The current console beta groups Settings into one column of sections:

## General

Deployment kind (desktop or server), licence tier in effect, licence details, and the list of
modules and whether each is enabled (mirroring `GET /api/v1/capabilities` — see
[Modules, feature flags and licensing](modules-flags-licensing.md)).

## Licence

Upload a `.lic` file to unlock paid tiers. See [Licensing and paid features](licensing.md) for the
full upload flow, tiers, and what happens at expiry.

## Feature Flags

This workspace's flag rules, toggled in place. Changes take effect on every replica without a
restart.

## Approval Channels

Where approval requests beyond the console itself are sent — webhook, Slack, or email — and the
rules for which approvals go to which channel. See
[Approvals and approval channels](approvals-and-channels.md).

## Session

How you are signed in, when your session expires, and **Sign Out**.

## Planned

A left-hand section list and dedicated per-module configuration forms are planned; today's beta
is the single grouped column described above.

## Company Login

Lets people sign in with your identity provider (Okta, Microsoft Entra, Google, Keycloak or any
OpenID Connect provider). Needs token sign-in and a master key, which the standard install has.

1. Copy the **Redirect URL** shown here and register it in your provider as a web application's
   redirect (callback) URL.
2. Enter the provider's **Issuer URL**, the **Client ID** and **Client Secret** it gave you, and the
   **Allowed Email Domains** (for example `acme.com`).
3. **Save**. The sign-in page now shows **Sign In with SSO**. Use **Try Sign-In** to check it.

The client secret is stored encrypted and never shown again; leave it empty to keep it. Anyone
from an allowed domain whose provider confirms a verified email can sign in, with full access
(roles are planned). The operator token keeps working as a fallback. **Turn Off** removes the
settings. Step-by-step setup for each provider and fixes for failed sign-ins:
[Company sign-in (SSO)](company-sign-in.md).
