# ⚡ Quick Start Guide

Get EcoDeploy running in 5 minutes!

## 🎯 Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **A Supabase account** - [Sign up free](https://supabase.com)

## 🚀 Installation (5 Steps)

### 1️⃣ Install Node.js Dependencies

```bash
npm install
```

This will install all required packages including Next.js, React, Tailwind CSS, ShadcnUI components, and Supabase client.

### 2️⃣ Setup Supabase Database

1. Go to [app.supabase.com](https://app.supabase.com)
2. Create a new project
3. Go to **SQL Editor** and run this:

```sql
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT TO anon
  WITH CHECK (true);
```

### 3️⃣ Get Your Supabase Credentials

1. In Supabase, go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### 4️⃣ Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your Supabase credentials
```

Your `.env.local` should look like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5️⃣ Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## ✅ Test It Works

1. Enter an email in the waitlist form
2. Click "Join Waitlist"
3. You should see a success message
4. Check Supabase → **Table Editor** → `waitlist` to see your email

## 🎨 What You Get

- ✨ Beautiful dark-mode landing page
- 🌿 Emerald green accent colors
- 📱 Fully mobile-responsive
- 🚀 Hero section with bold headline
- 📝 Working waitlist form
- 🎯 Features grid (3 cards)
- 🔒 Secure Supabase integration
- ⚡ Next.js 15 with App Router
- 🎭 ShadcnUI components

## 📁 Project Structure

```
ecodeploy-web/
├── src/
│   ├── app/
│   │   ├── page.tsx          # 👈 Main landing page
│   │   ├── actions.ts        # 👈 Waitlist submission logic
│   │   └── layout.tsx        # Root layout
│   ├── components/
│   │   ├── waitlist-form.tsx # 👈 Waitlist form component
│   │   └── ui/               # ShadcnUI components
│   └── lib/
│       └── supabase.ts       # 👈 Supabase client
└── .env.local                # 👈 Your credentials (don't commit!)
```

## 🛠️ Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🚨 Troubleshooting

### "Cannot find module 'next'"

```bash
rm -rf node_modules package-lock.json
npm install
```

### "Failed to join waitlist"

- Check your `.env.local` file exists
- Verify Supabase credentials are correct
- Make sure Supabase project is active

### Styling looks wrong

- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check `globals.css` is imported in `layout.tsx`

## 📚 Next Steps

1. **Customize the content** - Edit [`src/app/page.tsx`](./src/app/page.tsx)
2. **Change colors** - Modify [`src/app/globals.css`](./src/app/globals.css)
3. **Deploy to Vercel** - See [DEPLOYMENT.md](./DEPLOYMENT.md)
4. **Add more features** - Check the roadmap in [README.md](./README.md)

## 🆘 Need Help?

- 📖 Full documentation: [README.md](./README.md)
- 🗄️ Supabase setup: [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
- 🚀 Deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 🐛 Found a bug? Open an issue on GitHub

## 🎉 You're Ready!

Start building your sustainable deployment platform! 🌿

---

**Pro Tip:** Star the repo on GitHub to stay updated with new features!
