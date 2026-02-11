# 🚀 Deployment Guide for EcoDeploy

This guide covers deploying your EcoDeploy landing page to production using Vercel (recommended) or other platforms.

## 📋 Pre-Deployment Checklist

Before deploying, make sure you have:

- ✅ Completed Supabase setup (see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md))
- ✅ Tested the waitlist form locally
- ✅ Committed all your code to Git
- ✅ Created a GitHub repository

## 🎯 Option 1: Deploy to Vercel (Recommended)

Vercel is the recommended platform as it's built by the creators of Next.js and offers the best performance and developer experience.

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: EcoDeploy landing page"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/ecodeploy-web.git
git branch -M main
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in (use your GitHub account for easy integration)
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js settings

### Step 3: Configure Environment Variables

In the Vercel project configuration:

1. Scroll to "Environment Variables"
2. Add the following variables:

   | Name                            | Value                     |
   | ------------------------------- | ------------------------- |
   | `NEXT_PUBLIC_SUPABASE_URL`      | Your Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key    |

3. Make sure to add them for all environments (Production, Preview, Development)

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for the build to complete
3. Your site is live! 🎉

You'll get a URL like: `https://ecodeploy-web.vercel.app`

### Step 5: Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your custom domain (e.g., `ecodeploy.dev`)
4. Follow the DNS configuration instructions
5. Vercel will automatically provision SSL certificates

## 🔄 Continuous Deployment

With Vercel, every push to your main branch automatically triggers a new deployment:

```bash
# Make changes
git add .
git commit -m "Update hero section"
git push

# Vercel automatically deploys! ✨
```

Preview deployments are created for pull requests automatically.

## 🌐 Option 2: Deploy to Netlify

### Step 1: Push to GitHub

Same as Vercel (see above)

### Step 2: Import to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository

### Step 3: Configure Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `.next`
- **Node version:** 18 or higher

### Step 4: Environment Variables

Add the same environment variables as Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 5: Deploy

Click "Deploy site" and wait for the build to complete.

## 🐳 Option 3: Deploy with Docker

### Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Build and Run

```bash
# Build the image
docker build -t ecodeploy-web .

# Run the container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your_url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key \
  ecodeploy-web
```

## 📊 Post-Deployment Checklist

After deploying, verify:

- ✅ Site loads correctly
- ✅ Dark theme is applied
- ✅ Waitlist form is visible
- ✅ Form submission works
- ✅ Success/error messages display correctly
- ✅ Mobile responsiveness works
- ✅ All links work (social media icons)
- ✅ Check Supabase to confirm emails are being saved

## 🔍 Testing Your Deployment

### 1. Test the Waitlist Form

1. Visit your deployed site
2. Enter a test email
3. Submit the form
4. Check Supabase Table Editor to confirm the email was saved

### 2. Test Error Handling

1. Try submitting an invalid email
2. Try submitting the same email twice
3. Verify appropriate error messages appear

### 3. Test Mobile Responsiveness

1. Open Chrome DevTools (F12)
2. Click the device toolbar icon
3. Test on different screen sizes:
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - Desktop (1920px)

## 🚨 Troubleshooting

### Build Fails

**Error: "Cannot find module 'next'"**

- Solution: Make sure `package.json` includes all dependencies
- Run `npm install` locally to verify

**Error: "Environment variable not found"**

- Solution: Add environment variables in your deployment platform
- Make sure they start with `NEXT_PUBLIC_` for client-side access

### Waitlist Form Not Working

**Form submits but no data in Supabase**

- Check environment variables are set correctly
- Verify Supabase URL and key are correct
- Check browser console for errors

**"Failed to join waitlist" error**

- Verify Supabase RLS policies are set up correctly
- Check Supabase project is active (not paused)
- Review Supabase logs for errors

### Styling Issues

**Dark theme not applied**

- Check `globals.css` is imported in `layout.tsx`
- Verify `className="dark"` is on the `<html>` tag
- Clear browser cache and hard refresh

## 📈 Monitoring & Analytics

### Add Vercel Analytics (Free)

1. In your Vercel project, go to "Analytics"
2. Click "Enable"
3. Add to your `layout.tsx`:

```tsx
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Monitor Supabase Usage

1. Go to Supabase Dashboard → Settings → Usage
2. Monitor:
   - Database size
   - API requests
   - Bandwidth

Free tier limits:

- 500 MB database
- 2 GB bandwidth
- 50,000 monthly active users

## 🔐 Security Best Practices

### Environment Variables

- ✅ Never commit `.env.local` to Git
- ✅ Use `NEXT_PUBLIC_` prefix only for client-side variables
- ✅ Keep Supabase service role key secret (not used in this project)

### Supabase Security

- ✅ Enable Row Level Security (RLS)
- ✅ Use anon key for public operations
- ✅ Regularly review access logs

### Rate Limiting

Consider adding rate limiting to prevent spam:

- Use Vercel Edge Config
- Implement Supabase rate limiting (see SUPABASE_SETUP.md)
- Add CAPTCHA for production

## 🎉 You're Live!

Congratulations! Your EcoDeploy landing page is now live and collecting waitlist signups.

### Next Steps

1. Share your site on social media
2. Monitor signups in Supabase
3. Set up email notifications
4. Add Google Analytics or Plausible
5. Create a blog or documentation site
6. Build the actual product! 🚀

## 📞 Need Help?

- Check the [README.md](./README.md) for general information
- Review [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for database issues
- Open an issue on GitHub
- Join our community Discord (coming soon)

---

**Happy Deploying! 🌿**
