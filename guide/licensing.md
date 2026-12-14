---
title: Licensing and paid features
section: Deploy
order: 5
summary: Upload a .lic file to unlock paid tiers, how the lifecycle works, and what each tier includes.
---

# Licensing and paid features

Every Decoy install ships every feature in the binary; paid features stay off until a licence
turns them on. Enforcement happens on the server — the console only shows what the server's
`GET /api/v1/capabilities` says is allowed. See
[Modules, feature flags and licensing](modules-flags-licensing.md) for how tiers, flags and
modules interact.

## Tiers

> This tier table is marked as a draft in the product's own licensing notes — expect it to
> change.

| Feature | Free | Team | Enterprise |
|---|:-:|:-:|:-:|
| Gateway for MCP, HTTP and OpenAPI upstreams | ✓ | ✓ | ✓ |
| Recording: Calls, Sessions, Overview | ✓ | ✓ | ✓ |
| Policies, effect classes, approvals in the console | ✓ | ✓ | ✓ |
| Agents | up to 3 | unlimited | unlimited |
| Twins from a spec | ✓ | ✓ | ✓ |
| Twins built from traffic, fidelity, replay | | ✓ | ✓ |
| Live ↔ twin routing per profile, fault injection | | ✓ | ✓ |
| Approval channels (Slack, email, webhook) | | ✓ | ✓ |
| Retention settings, token analytics | | ✓ | ✓ |
| Company login (OIDC/SAML), roles | | | ✓ |
| Audit export to a SIEM | | | ✓ |
| Several replicas (high availability), Helm support | | | ✓ |
| Vault for secrets, air-gapped install support | | | ✓ |
| Workflow mining and datasets, Code Mode sandbox | | | ✓ |

**Seats** are people who sign in to the console (counted once company login exists). A licence
can also name extra modules outside its base tier.

## Lifecycle

- **Valid** until its expiry date.
- **Grace**: for 14 days after expiry, paid features stay on and the console says so.
- **Expired**: after the grace period, the install runs on the free tier. Data is never deleted
  and live traffic never stops.
- A licence verifies **offline**, with a key built into the server — no call home — so
  air-gapped installs work.

## Installing a licence

**Settings → Licence → Choose Licence File → Install Licence** in the console, or:

```bash
curl -X PUT https://gw.example.com/api/v1/licence \
  -H "Authorization: Bearer $OPERATOR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"licence": "<the .lic file's contents>"}'
```

The licence text is verified before anything is stored, so an invalid licence never replaces a
good one. Once installed, it applies to every workspace and replica at once, with no restart. For
automated deployments, set `licence_file` to a path the server can read at startup — it's used
only when no licence has been installed through the API yet.

## Issuing a licence (internal use)

> The licence-issuing tool (`apps/licensing`) never ships to customers — it is an internal tool
> for whoever owns the signing key.

The signing key is created once with `licensing keygen ~/.config/app-licensing` and lives only on
the issuer's machine; back it up offline (for example in a password manager). If it is lost, no
new licences can be issued until a new key ships in a release. Its public half is built into the
server (`apps/server/licence.pub`).

```bash
cargo run -q -p licensing -- issue --key ~/.config/app-licensing/signing.key \
  --licensee "Acme Corp" --tier team --seats 25 --days 365 --out acme-corp.lic
```

Send the resulting `.lic` file to the customer for them to upload as described above.

## Related

- [Modules, feature flags and licensing](modules-flags-licensing.md)
- [Console: Settings](settings.md)
- [Distribution](distribution.md)
