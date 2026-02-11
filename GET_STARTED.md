# 🚀 Get Started with EcoDeploy

Welcome! This guide will help you get your EcoDeploy landing page up and running.

## 📋 What You Have

I've created a complete, production-ready Next.js landing page for EcoDeploy with:

### ✨ Features

- **Hero Section** - Bold headline "Deploy Code. Not Carbon."
- **Waitlist Form** - Collect emails with Supabase integration
- **Features Grid** - 3 feature cards with icons
- **Tech Stack Section** - Showcase your technologies
- **Footer** - Social media links and branding
- **Dark Mode** - Beautiful slate theme with emerald accents
- **Mobile Responsive** - Works perfectly on all devices

### 🛠️ Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- ShadcnUI Components
- Supabase (PostgreSQL)
- Lucide React Icons

## 🎯 Quick Start (Choose Your Path)

### Path 1: I Have Node.js Installed ✅

```bash
# 1. Install dependencies
npm install

# 2. Setup Supabase (see SUPABASE_SETUP.md)

# 3. Configure environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# 4. Start development server
npm run dev

# 5. Open http://localhost:3000
```

**Time:** ~10 minutes

### Path 2: I Need to Install Node.js First 📦

Follow the complete guide in [`SETUP_INSTRUCTIONS.md`](./SETUP_INSTRUCTIONS.md)

**Time:** ~20 minutes (including Node.js installation)

## 📚 Documentation

I've created comprehensive documentation for you:

| Document                                           | Purpose                     | When to Use                     |
| -------------------------------------------------- | --------------------------- | ------------------------------- |
| [`README.md`](./README.md)                         | Complete project overview   | Start here for general info     |
| [`QUICKSTART.md`](./QUICKSTART.md)                 | Get running in 5 minutes    | When you have Node.js installed |
| [`SETUP_INSTRUCTIONS.md`](./SETUP_INSTRUCTIONS.md) | Complete setup from scratch | When starting fresh             |
| [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md)         | Detailed database guide     | Setting up Supabase             |
| [`DEPLOYMENT.md`](./DEPLOYMENT.md)                 | Deploy to production        | When ready to go live           |

## 🗂️ Project Structure

```
d:/EcoDeploy/
├── 📄 Documentation
│   ├── README.md                  # Main documentation
│   ├── QUICKSTART.md              # Quick start guide
│   ├── SETUP_INSTRUCTIONS.md      # Complete setup guide
│   ├── SUPABASE_SETUP.md          # Database setup
│   ├── DEPLOYMENT.md              # Deployment guide
│   └── GET_STARTED.md             # This file
│
├── ⚙️ Configuration
│   ├── package.json               # Dependencies
│   ├── tsconfig.json              # TypeScript config
│   ├── tailwind.config.ts         # Tailwind config
│   ├── next.config.js             # Next.js config
│   ├── components.json            # ShadcnUI config
│   ├── .eslintrc.json             # ESLint config
│   ├── .gitignore                 # Git ignore rules
│   ├── .env.example               # Environment template
│   └── LICENSE                    # MIT License
│
└── 💻 Source Code
    └── src/
        ├── app/
        │   ├── page.tsx           # 🏠 Landing page
        │   ├── layout.tsx         # Root layout
        │   ├── globals.css        # Global styles
        │   └── actions.ts         # Server actions
        ├── components/
        │   ├── waitlist-form.tsx  # 📝 Waitlist form
        │   └── ui/                # ShadcnUI components
        └── lib/
            ├── supabase.ts        # 🗄️ Database client
            └── utils.ts           # Utilities
```

## 🎨 Customization Guide

### Change Colors

Edit [`src/app/globals.css`](./src/app/globals.css):

```css
/* Change primary color (currently emerald) */
--primary: 142.1 76.2% 36.3%; /* Emerald green */

/* Try these alternatives: */
--primary: 217.2 91.2% 59.8%; /* Blue */
--primary: 262.1 83.3% 57.8%; /* Purple */
--primary: 346.8 77.2% 49.8%; /* Red */
```

### Change Content

Edit [`src/app/page.tsx`](./src/app/page.tsx):

- Line 29-33: Hero headline
- Line 35-39: Hero description
- Line 55-57: Section titles
- Line 70-76: Feature 1 content
- Line 84-90: Feature 2 content
- Line 98-104: Feature 3 content

### Add Your Logo

1. Add your logo to `public/logo.png`
2. Update [`src/app/page.tsx`](./src/app/page.tsx) line 13:

```tsx
<Image src="/logo.png" alt="EcoDeploy" width={32} height={32} />
```

## 🔑 Environment Variables

You need these from Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Get them from: Supabase Dashboard → Settings → API

## ✅ Testing Checklist

Before deploying, test:

- [ ] Landing page loads correctly
- [ ] Dark theme is applied
- [ ] Waitlist form is visible
- [ ] Can submit email successfully
- [ ] Success message appears
- [ ] Email appears in Supabase
- [ ] Error handling works (try invalid email)
- [ ] Mobile responsive (test on phone)
- [ ] All links work

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

- Free hosting
- Automatic deployments
- Built-in analytics
- Custom domains

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for step-by-step instructions.

### Option 2: Netlify

- Free hosting
- Good for static sites
- Easy setup

### Option 3: Docker

- Self-hosted
- Full control
- Requires server

## 📊 What's Next?

### Phase 1: Launch (Current)

- [x] Landing page created
- [x] Waitlist system working
- [ ] Deploy to production
- [ ] Share on social media
- [ ] Collect 100+ emails

### Phase 2: Build MVP

- [ ] Carbon-aware scheduling PoC
- [ ] Real-time SCI dashboard
- [ ] User authentication
- [ ] Basic deployment features

### Phase 3: Beta Launch

- [ ] Invite waitlist users
- [ ] Gather feedback
- [ ] Iterate on features
- [ ] Add documentation

### Phase 4: Public Launch

- [ ] Open to public
- [ ] Marketing campaign
- [ ] Blog and content
- [ ] Community building

## 🆘 Need Help?

### Common Issues

**"Cannot find module 'next'"**

```bash
npm install
```

**"Failed to join waitlist"**

- Check `.env.local` exists
- Verify Supabase credentials
- Check Supabase project is active

**Port 3000 in use**

```bash
npm run dev -- -p 3001
```

### Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [ShadcnUI Docs](https://ui.shadcn.com)
- [Supabase Docs](https://supabase.com/docs)

### Support

- 📖 Read the documentation files
- 🐛 Check troubleshooting sections
- 💬 Open an issue on GitHub
- 🌐 Join the community (coming soon)

## 🎉 You're Ready!

Everything is set up and ready to go. Just follow these steps:

1. **Install Node.js** (if needed)
2. **Run `npm install`**
3. **Setup Supabase**
4. **Configure `.env.local`**
5. **Run `npm run dev`**
6. **Test the waitlist**
7. **Deploy to Vercel**
8. **Share with the world!**

## 💚 Built for Sustainability

Remember, EcoDeploy is about building a sustainable future. As you develop:

- ✅ Optimize images and assets
- ✅ Minimize JavaScript bundle size
- ✅ Use efficient database queries
- ✅ Choose green hosting providers
- ✅ Monitor and reduce carbon footprint

**Let's build a greener internet together! 🌿**

---

<p align="center">
  <strong>Questions? Start with <a href="./README.md">README.md</a> or <a href="./QUICKSTART.md">QUICKSTART.md</a></strong>
</p>
