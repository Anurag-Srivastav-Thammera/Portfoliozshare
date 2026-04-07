# Domain Setup Guide: Vercel + Namecheap

This guide documents the steps to connect the custom domain `anuragsrivastavthammera.me` from Namecheap to a Vercel deployment.

## Step 1: Add Domain to Vercel
1.  Go to the **Vercel Dashboard** and select the project.
2.  Navigate to **Settings** > **Domains**.
3.  Enter `anuragsrivastavthammera.me` and click **Add**.
4.  Vercel will provide the required DNS records (A Record and CNAME).

## Step 2: Clean Up Namecheap Records
**Important:** Before adding new records, remove any conflicting records (e.g., existing GitHub Pages records).

1.  Log in to **Namecheap**.
2.  Go to **Domain List** > **Manage** (next to your domain).
3.  Select the **Advanced DNS** tab.
4.  **Delete** all existing **A Records** (specifically those pointing to `185.199...` which are for GitHub).
5.  **Delete** any existing **CNAME Records** for `www`.

## Step 3: Add Vercel DNS Records in Namecheap
Add the following two records in the **Advanced DNS** tab:

### Record 1: Root Domain
| Type | Host | Value | TTL |
| :--- | :--- | :--- | :--- |
| **A Record** | `@` | `76.76.21.21` | Automatic |

### Record 2: Subdomain (www)
| Type | Host | Value | TTL |
| :--- | :--- | :--- | :--- |
| **CNAME Record** | `www` | `cname.vercel-dns.com` | Automatic |

*Note: If Vercel provides a different CNAME value in their dashboard, use that instead.*

## Step 4: Verification
1.  Return to the **Vercel Domains** settings page.
2.  Wait for the DNS configuration to propagate. This is usually fast but can take up to 24-48 hours.
3.  Once the status indicators turn **Green**, the site is live.
4.  Vercel will automatically generate an SSL certificate for HTTPS.
