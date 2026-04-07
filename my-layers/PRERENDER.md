# Prerender Configuration for Vercel

This file configures Vercel to prerender key routes for better SEO and social sharing.

## How it works

When deployed to Vercel, this configuration tells Vercel to:
1. Pre-render static HTML for listed routes
2. Serve that HTML to social crawlers and bots
3. Serve the regular SPA to browsers

## Routes prerendered

- `/` - Homepage
- `/about` - About page
- `/writer` - Writer portfolio
- `/company` - Company page
- `/blog` - Blog listing
- `/blog/1` through `/blog/6` - Individual blog posts

## Testing locally

The prerendered pages won't be visible in dev mode. Deploy to Vercel to test.

## Updating

When you add new blog posts or pages, update the `routes` array in `vercel.json`.
