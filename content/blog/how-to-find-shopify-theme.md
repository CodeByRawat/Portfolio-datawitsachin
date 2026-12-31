---
title: "How to Find Out What Shopify Theme a Store Is Using (4 Ways That Work)"
description: "What Shopify theme is that store using? Four ways to find out: a one-click Chrome extension, the page source, the browser console and online detectors. Plus what to do when the theme is renamed or custom, and how to see the store's apps, fonts and colours."
date: 2026-12-31
cluster: web
order: 554
hire: a Shopify store
hirekind: web
---

<p class="lede"><strong>To find out what Shopify theme a store is using</strong>, open the store, view the page source and search for <code>Shopify.theme</code>. The <strong><code>schema_name</code></strong> value next to it is the theme the store was built on. If you would rather not read code, a Chrome extension such as <a href="/undertheme/">Undertheme</a> does the same check in one click and adds the theme's maker, price and a link to buy it.</p>

<figure style="margin:32px 0"><img src="/undertheme/guide/cover.webp" alt="A Shopify theme detector showing a store's theme name, maker and price" width="1280" height="800" style="max-width:100%;height:auto;border-radius:16px"></figure>

You see a store that looks great. The product page is clean, the cart slides in nicely, and you want the same thing for your own shop or for a client. The fastest way to get there is to find the theme it is built on. Here are four ways to do that, from quickest to most manual, and what to do when the answer is not clear.

## First, check the site is on Shopify

These methods only work on Shopify stores. Three quick signs:

- The checkout or cart address contains `myshopify.com` or `/checkouts/`
- Image addresses on the page start with `cdn.shopify.com` or contain `/cdn/shop/`
- The page source mentions `Shopify.theme`

If none of these show up, the site runs on something else, such as WordPress with WooCommerce. Method 1 below still works there.

## Method 1: Use a Chrome extension (fastest)

A theme detector extension reads the page for you and shows the answer in a small window.

With [Undertheme](/undertheme/), the steps are:

1. Add the extension to Chrome
2. Open the store you are curious about
3. Click the Undertheme icon

You get the **theme name and version**, **who made it**, **what it costs** in the Shopify Theme Store and a link to it. It also tells you when a theme is free, retired, sold outside the Theme Store or custom-built for that store.

**Good for:** agency owners, freelancers and store owners who check stores often and want the maker and price without a second search.

**Cost:** the first 5 sites are free, then $5 once for unlimited checks.

## Method 2: Read the page source (free, no tools)

Every Shopify store tells the browser which theme it is running. You only need to know where to look.

1. Open the store in Chrome
2. Right-click an empty part of the page and choose **View Page Source** (or press `Ctrl+U` on Windows, `Cmd+Option+U` on Mac)
3. Press `Ctrl+F` or `Cmd+F` and search for `Shopify.theme`
4. Read the values next to it

<figure style="margin:32px 0"><img src="/undertheme/guide/view-source.webp" alt="Page source of a Shopify store with Shopify.theme highlighted, showing name, schema_name and theme_store_id" width="1280" height="720" loading="lazy" style="max-width:100%;height:auto;border-radius:16px"><figcaption style="font-size:14px;color:#6b6b6b;margin-top:8px">What you are looking for in the page source.</figcaption></figure>

Here is what each value means:

| Value | What it tells you |
|---|---|
| `name` | What the store owner called their copy. Often renamed, like "Summer 2026 - LIVE" |
| `schema_name` | The real theme the store started from, like "Impulse" or "Dawn" |
| `schema_version` | The version of that theme |
| `theme_store_id` | The theme's number in the Shopify Theme Store. Empty means it was not bought there |

**The one to trust is `schema_name`.** Store owners rename their copy all the time, so `name` alone can send you looking for a theme that does not exist.

Once you have the name, search for it in the Shopify Theme Store to find the maker and the price.

## Method 3: Ask the browser console

This is the same information as Method 2, but cleaner to read.

1. Open the store
2. Right-click, choose **Inspect**, then open the **Console** tab
3. Type `Shopify.theme` and press Enter

The console prints the same values in a tidy list. If it prints `undefined`, the site is either not on Shopify or is a custom "headless" build that does not use a normal theme.

## Method 4: Use an online theme detector

Several websites let you paste a store address and get the theme name back. They work for the simple case and need no install.

The trade-offs:

- You have to copy and paste each address
- Many only return the theme name, with no maker, price or version
- Some stores block these tools, so you get no answer
- You are sending the address you are researching to someone else's server

They are fine for a one-off check. If you look at stores every week, an extension is quicker.

## What if the theme is renamed, custom or hidden?

Not every store gives a clean answer. Here is how to read the common cases.

- **`name` is strange but `schema_name` is a known theme.** The store renamed its copy. Trust `schema_name`.
- **`theme_store_id` is empty and `schema_name` is a real name.** The theme was bought outside the Shopify Theme Store, often directly from the theme's maker or from a marketplace such as ThemeForest.
- **`schema_name` is something you cannot find anywhere.** The theme is most likely custom-built for that store, or a known theme changed so heavily that the name was replaced.
- **`Shopify.theme` is missing.** The store is probably headless: Shopify runs the back end, and a separate custom front end runs the pages. There is no theme to copy.

A custom theme is not a dead end. You can still note the layout, fonts and colours and rebuild the parts you like on a theme you own.

## How to see which apps a Shopify store uses

The theme is only half of how a store works. Reviews, email pop-ups, subscriptions and upsells usually come from apps.

You can spot apps by hand: in the page source, search for the names of script files and look for well-known names such as Klaviyo, Judge.me or Recharge. It works, but it is slow and easy to miss things.

<figure style="margin:32px 0"><img src="/undertheme/guide/apps.webp" alt="A list of the apps a Shopify store runs, each with its logo and category" width="1280" height="800" loading="lazy" style="max-width:100%;height:auto;border-radius:16px"></figure>

Undertheme recognises over 120 popular apps and tools from the marks they leave on the page, and lists each one with its logo and what it does.

## Copy the fonts and colours too

Two stores on the same theme can look completely different. Most of that difference is **fonts and colours**.

By hand: right-click any text, choose **Inspect**, and read `font-family` and `color` in the Styles panel. Repeat for headings, body text, buttons and backgrounds.

<figure style="margin:32px 0"><img src="/undertheme/guide/fonts-colours.webp" alt="Fonts and colour swatches read from a Shopify store, ready to copy" width="1280" height="800" loading="lazy" style="max-width:100%;height:auto;border-radius:16px"></figure>

Or let a tool collect them. Undertheme shows the heading and body fonts and the main colours as swatches. Click one to copy it, or export everything as CSS variables or a DESIGN.md file for your designer or AI tool.

## You found the theme. Now what?

1. **Check the price.** Shopify has free themes, and most paid themes cost between about $100 and $500, paid once
2. **Try the demo.** Every theme in the Theme Store has a live demo. Click through product, collection and cart pages
3. **List what is not the theme.** Reviews, bundles and pop-ups are usually apps with their own monthly cost
4. **Budget for setup.** The store you admire has good photos, good copy and careful settings. The theme gives you the frame, not the finished store

Buying the same theme is completely normal. Copying a store's photos, text or logo is not.

## Which method should you use?

| Method | Speed | Shows maker and price | Shows apps, fonts, colours | Cost |
|---|---|---|---|---|
| Chrome extension | One click | Yes | Yes | 5 free checks, then $5 once |
| Page source | 2 to 3 minutes | No, search separately | Only by hand | Free |
| Browser console | 1 to 2 minutes | No, search separately | No | Free |
| Online detector | About a minute | Sometimes | Rarely | Usually free |

If you check one store a year, use the page source. If you do it for client work, pitches or competitor research, an extension pays for itself in the first week.

## Frequently asked questions

### How do I find out what Shopify theme a store is using?
Open the store, view the page source and search for `Shopify.theme`. The `schema_name` value is the theme. A Chrome extension such as Undertheme shows the same answer in one click, with the maker and price.

### Is it legal to find out which theme a store uses?
Yes. The theme name is public information that the store sends to every visitor's browser. Buying and using the same theme is normal. Copying the store's own photos, text or branding is not allowed.

### Why does the theme name not match anything in the Shopify Theme Store?
Store owners often rename their copy of a theme. Look at `schema_name` instead of `name`. If that is also unknown, the theme is probably custom-built or was bought outside the Theme Store.

### Can I find the theme of a store that is not on Shopify?
Yes, with different signs. On WordPress, the theme's folder name appears in the page source under `/wp-content/themes/`. Undertheme reads this for you and names the theme and its author.

### What is the difference between name and schema_name?
`name` is the label the store owner gave their copy, and they can change it freely. `schema_name` is the original theme it came from, which is the one you can buy.

### How can I see which apps a Shopify store is using?
Search the page source for script names from well-known apps, or use a detector. Undertheme lists the apps it finds with their logos and categories.

### Can a store hide its theme?
A store can rename its copy, and custom or headless stores do not have a standard theme to show. In those cases a detector will report the theme as custom or unlisted.
