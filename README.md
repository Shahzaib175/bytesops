# ByteOps Website

Next.js (App Router) + TypeScript + Tailwind CSS website for **ByteOps**, an AWS, DevOps and DevSecOps consultancy.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Environment variables (contact form)

The contact form posts to `/api/contact`, which emails each enquiry to you through [Resend](https://resend.com).
Set these in your hosting dashboard (e.g. Vercel → Project → Settings → Environment Variables). Never commit them.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | API key from resend.com |
| `CONTACT_TO_EMAIL` | yes | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | no | Verified sender, e.g. `ByteOps <hello@bytesops.com>`. Defaults to Resend's test sender. |

Until both required variables are set, the form shows a friendly error and points visitors to WhatsApp, so leads are never lost silently.

## Where to edit content

| What | File |
| --- | --- |
| Company, founder bio, access practices | `data/company.ts` |
| Services (page copy, FAQs, SEO titles) | `data/services.ts` |
| Reference projects / future case studies | `data/projects.ts` |
| Engagement models (pricing page) | `data/engagements.ts` |
| FAQs (also emitted as FAQ schema) | `data/faqs.ts` |
| Site URL, WhatsApp, LinkedIn, GitHub | `config/site.ts` |

SEO is generated from this data: per-page titles and descriptions, `sitemap.xml`, `robots.txt`, Open Graph image and JSON-LD structured data.
