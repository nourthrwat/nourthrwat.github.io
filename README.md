# nur. website

Astro site for Nour. Needs Node 22.23.4 or newer.

```
npm install
npm run dev       # work on it at http://localhost:4321
npm run build     # type check, then build into dist/
npm run preview   # look at the built site
```

## Hosting on GitHub Pages

The site publishes itself: every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and puts it online.

The repository must be named `nourthrwat.github.io`, and in its Settings → Pages, Source must be "GitHub Actions".

### Connect your own domain later

1. In the repository, open Settings → Pages, enter the domain under Custom domain, and add the DNS records GitHub asks for.
2. In `src/data/site.ts`, change `url` to `https://yourdomain.com` and push. This also lets Google index the site, which is off while it runs on github.io.

If you connect a domain here, your other GitHub Pages projects (such as Nina) move to that domain too, e.g. `yourdomain.com/Nina`.

## Settings

Links and contact details are in `src/data/site.ts`. The call buttons open WhatsApp until you add a Calendly link as `bookingUrl`.

## Common updates

| To change | Edit |
| --- | --- |
| Web projects | `src/content/projects/` |
| SEO case study pages | `src/content/seo-case-studies/` |
| Homepage results | `src/content/case-studies/` |
| Client reviews | `src/content/testimonials/` |
| FAQ | `src/data/faqs.ts` |
| Services | `src/data/services.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Homepage section order | `src/pages/index.astro` |

### Add a web project

1. Put a 1440 × 900 screenshot in `src/assets/projects/`.
2. Copy a file in `src/content/projects/` and edit it:

```
---
title: "Client name"
description: "What you did, in one line."
image: ../../assets/projects/client-name.jpg
url: https://client.com
industry: "Fintech"
country: "Egypt"
order: 17
featured: false
---
```

`featured: true` puts it on the homepage. Leave out `url` and the card has no link. `draft: true` hides it.

### Add an SEO case study

Copy a file in `src/content/seo-case-studies/`. The file name becomes the address. The page, its card, the filter count, the charts and the sitemap entry are all made from that one file.

Charts come in three types: `bars`, `horizontal` and `compare`. Change the numbers and the chart redraws itself.

### Private paid ads page

`/paid-ads/` is a list to send to a client, with one page per case study. Its text and numbers are in `src/content/paid-ads/`. These pages have no menu and link only to each other. Nothing else links to them, and they are hidden from search engines. Anyone with the link can open it, and its content is visible in this repository.

### Add a review

Copy a file in `src/content/testimonials/`, paste the review word for word, and set the project, date and order.

### Animate something new

- `data-reveal` on any element fades it in when it is seen. `style="--i:2"` delays it.
- `<h2 data-words><Words text="My *heading*" /></h2>` raises the heading word by word. Stars make a word italic.
- `<span data-count>120</span>` counts up when it is seen.

Speeds and distances are at the end of `src/styles/global.css`, smooth scrolling is in `src/scripts/motion.ts`.

### Add a page

Copy `src/pages/_page-template.astro` to a new name. The file name becomes the address: `about.astro` is `/about/`.

These pages are already wired up. Create the file and its links appear on their own:

| File in `src/pages/` | Where it gets linked |
| --- | --- |
| `about.astro` | Menu, footer |
| `paid-ads-case-studies.astro` | Homepage, footer |
| `services/seo-aeo-geo.astro` | Service card |
| `services/web-design.astro` | Service card |
| `services/social-media-ads.astro` | Service card |

For any other page, add its link in `src/data/navigation.ts`.
