# Free Tools Guide for NocapFinds

Everything you need to run your affiliate blog — **100% free**.

---

## 🌐 Hosting (Free)

| Tool | What It Does | Link |
|---|---|---|
| **GitHub Pages** | Host your site for free directly from a GitHub repo. Just push your files! | [pages.github.com](https://pages.github.com) |
| **Netlify** | Drag-and-drop your folder to deploy. Free SSL, custom domain support. | [netlify.com](https://www.netlify.com) |
| **Vercel** | Another great free hosting option with instant deploys. | [vercel.com](https://vercel.com) |
| **Cloudflare Pages** | Fast, free hosting with global CDN. | [pages.cloudflare.com](https://pages.cloudflare.com) |

### How to Deploy (Netlify — Easiest):
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag your entire `sunny new website` folder onto the page
3. Done! You'll get a live URL instantly
4. (Optional) Connect a custom domain like `nocapfinds.com`

---

## 🖼️ Image Hosting (Free)

Since products.json uses image URLs, you need somewhere to host product images.

| Tool | Free Limit | Direct Link? | Link |
|---|---|---|---|
| **ImgBB** | Unlimited uploads | ✅ Yes | [imgbb.com](https://imgbb.com) |
| **Postimages** | Unlimited | ✅ Yes | [postimages.org](https://postimages.org) |
| **Imgur** | Unlimited | ✅ Yes | [imgur.com](https://imgur.com) |
| **Cloudinary** | 25GB storage free | ✅ Yes | [cloudinary.com](https://cloudinary.com) |

### How to Use ImgBB:
1. Go to [imgbb.com](https://imgbb.com)
2. Click "Start Uploading" and select your product image
3. After upload, click "Get Embed Codes"
4. Copy the **Direct Link** URL (ends in .jpg or .png)
5. Paste this URL into the admin form's "Image URL" field

---

## 💰 Affiliate Networks (Free to Join)

| Network | Best For | Commission | Link |
|---|---|---|---|
| **Amazon Associates** | Everything (beauty, tech, home, books) | 1-10% | [affiliate-program.amazon.com](https://affiliate-program.amazon.com) |
| **ShareASale** | Fashion, beauty, lifestyle brands | Varies | [shareasale.com](https://www.shareasale.com) |
| **CJ Affiliate** | Big-name brands | Varies | [cj.com](https://www.cj.com) |
| **Rakuten** | Major retailers | Varies | [rakutenadvertising.com](https://rakutenadvertising.com) |
| **LTK (LikeToKnowIt)** | Fashion & beauty influencers | Varies | [liketoknow.it](https://www.liketoknow.it) |
| **Impact** | DTC brands (Canva, Notion, etc.) | Varies | [impact.com](https://impact.com) |
| **PartnerStack** | SaaS & tech products | Varies | [partnerstack.com](https://partnerstack.com) |

### How to Get Affiliate Links:
1. Sign up for a network (Amazon Associates is easiest to start)
2. Search for the product you want to promote
3. Generate your unique affiliate link
4. Paste that link into the admin form's "Affiliate Link" field

---

## 🎨 Design & Image Editing (Free)

| Tool | What It Does | Link |
|---|---|---|
| **Canva** | Create product graphics, social posts, banners | [canva.com](https://www.canva.com) |
| **Remove.bg** | Remove image backgrounds instantly | [remove.bg](https://www.remove.bg) |
| **Photopea** | Free Photoshop alternative (browser-based) | [photopea.com](https://www.photopea.com) |
| **Unsplash** | Beautiful free stock photos | [unsplash.com](https://unsplash.com) |
| **Pexels** | Another great free stock photo site | [pexels.com](https://www.pexels.com) |

---

## 📊 Analytics (Free)

| Tool | What It Does | Link |
|---|---|---|
| **Google Analytics** | Track visitors, page views, traffic sources | [analytics.google.com](https://analytics.google.com) |
| **Google Search Console** | Monitor your SEO performance | [search.google.com/search-console](https://search.google.com/search-console) |
| **Built-in Click Tracking** | Your admin.html page tracks affiliate clicks in localStorage | Already included! |

### Adding Google Analytics:
1. Create a free account at [analytics.google.com](https://analytics.google.com)
2. Get your tracking ID (starts with `G-`)
3. Add this code in the `<head>` of all your HTML pages:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🔍 SEO Tools (Free)

| Tool | What It Does | Link |
|---|---|---|
| **Google Search Console** | See what search terms bring people to your site | [search.google.com/search-console](https://search.google.com/search-console) |
| **Ubersuggest** | Keyword research (3 free searches/day) | [neilpatel.com/ubersuggest](https://neilpatel.com/ubersuggest) |
| **AnswerThePublic** | Find questions people ask about topics | [answerthepublic.com](https://answerthepublic.com) |

---

## 📱 Social Media Tips for Driving Traffic

1. **Instagram** — Post product reels with your affiliate link in bio (use Linktree)
2. **TikTok** — "Things you didn't know you needed" videos go viral
3. **Pinterest** — Pin product images linking to your post pages (great for long-term traffic)
4. **Twitter/X** — Share finds with hashtags like #AmazonFinds #TikTokMadeMeBuyIt

---

## 📂 Your Workflow (Summary)

```
1. Find a product you love
2. Sign up for its affiliate program
3. Upload the product image to ImgBB
4. Open admin.html → Fill form → Generate JSON
5. Paste JSON into products.json
6. Push to GitHub / Re-deploy on Netlify
7. Share on socials 🚀
```

That's it! No database, no backend, no monthly costs. Just you and your finds ✨
