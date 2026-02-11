# 📦 Complete Setup Instructions for EcoDeploy

Since Node.js is not currently installed on your system, follow these instructions to get everything running.

## 🎯 Step 1: Install Node.js

### Windows Installation

1. **Download Node.js**
   - Go to [https://nodejs.org/](https://nodejs.org/)
   - Download the **LTS version** (Long Term Support)
   - Current recommended version: **Node.js 18.x or 20.x**

2. **Run the Installer**
   - Double-click the downloaded `.msi` file
   - Follow the installation wizard
   - ✅ Make sure to check "Add to PATH" option
   - Click "Install"

3. **Verify Installation**
   - Open Command Prompt (cmd) or PowerShell
   - Run these commands:

   ```bash
   node --version
   # Should show: v18.x.x or v20.x.x

   npm --version
   # Should show: 9.x.x or 10.x.x
   ```

## 🚀 Step 2: Install Project Dependencies

Once Node.js is installed:

```bash
# Navigate to your project directory
cd d:/EcoDeploy

# Install all dependencies
npm install
```

This will install:

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- ShadcnUI components
- Supabase client
- All other dependencies

**Expected time:** 2-3 minutes

## 🗄️ Step 3: Setup Supabase

### Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email

### Create a New Project

1. Click "New Project"
2. Fill in:
   - **Name:** EcoDeploy
   - **Database Password:** Create a strong password (save it!)
   - **Region:** Choose closest to your location
   - **Plan:** Free (perfect for getting started)
3. Click "Create new project"
4. Wait 2-3 minutes for provisioning

### Create the Waitlist Table

1. In your Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy and paste this SQL:

```sql
-- Create the waitlist table
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for performance
CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (join waitlist)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow authenticated users to read (for admin)
CREATE POLICY "Allow authenticated reads" ON waitlist
  FOR SELECT TO authenticated
  USING (true);
```

4. Click "Run" (or press Ctrl+Enter)
5. You should see "Success. No rows returned"

### Get Your API Credentials

1. Click **Settings** (gear icon) in the left sidebar
2. Click **API**
3. Copy these two values:

   **Project URL:**

   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```

   **anon public key:**

   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 🔐 Step 4: Configure Environment Variables

1. **Create the environment file:**

   ```bash
   # In your project directory (d:/EcoDeploy)
   copy .env.example .env.local
   ```

2. **Edit `.env.local`** with your favorite text editor (VS Code, Notepad++, etc.)

3. **Add your Supabase credentials:**

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

4. **Save the file**

⚠️ **Important:** Never commit `.env.local` to Git! It's already in `.gitignore`.

## 🎨 Step 5: Start the Development Server

```bash
# Make sure you're in the project directory
cd d:/EcoDeploy

# Start the development server
npm run dev
```

You should see:

```
▲ Next.js 15.0.3
- Local:        http://localhost:3000
- Ready in 2.5s
```

## 🌐 Step 6: Open in Browser

1. Open your web browser
2. Go to [http://localhost:3000](http://localhost:3000)
3. You should see the EcoDeploy landing page! 🎉

## ✅ Step 7: Test the Waitlist

1. Scroll to the waitlist form
2. Enter a test email (e.g., `test@example.com`)
3. Click "Join Waitlist"
4. You should see a success message

### Verify in Supabase

1. Go back to Supabase dashboard
2. Click **Table Editor** (left sidebar)
3. Click on the `waitlist` table
4. You should see your test email! ✅

## 🎯 What You've Built

Your EcoDeploy landing page includes:

### ✨ Features

- **Hero Section** with bold headline "Deploy Code. Not Carbon."
- **Waitlist Form** with email validation
- **Features Grid** showcasing 3 key features:
  - Carbon-Aware Scheduling
  - Real-time SCI Tracking
  - Green Badge Certification
- **Tech Stack Section** highlighting technologies
- **CTA Section** with another waitlist form
- **Footer** with social media links

### 🎨 Design

- Dark mode theme (slate/black background)
- Emerald green accents (#10b981)
- Fully mobile-responsive
- Modern, clean UI with ShadcnUI components
- Smooth animations and hover effects

### 🔧 Technical Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** ShadcnUI
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React

## 📝 Project Structure

```
d:/EcoDeploy/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main landing page
│   │   ├── layout.tsx         # Root layout with dark mode
│   │   ├── globals.css        # Global styles & theme
│   │   └── actions.ts         # Server Actions (waitlist)
│   ├── components/
│   │   ├── waitlist-form.tsx  # Waitlist form component
│   │   └── ui/                # ShadcnUI components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── card.tsx
│   │       └── badge.tsx
│   └── lib/
│       ├── supabase.ts        # Supabase client
│       └── utils.ts           # Utility functions
├── public/                    # Static assets
├── .env.local                 # Your environment variables (don't commit!)
├── .env.example               # Template for environment variables
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── tailwind.config.ts         # Tailwind config
├── next.config.js             # Next.js config
├── README.md                  # Main documentation
├── QUICKSTART.md              # Quick start guide
├── SUPABASE_SETUP.md          # Detailed Supabase guide
├── DEPLOYMENT.md              # Deployment instructions
└── SETUP_INSTRUCTIONS.md      # This file
```

## 🚀 Next Steps

### 1. Customize Your Landing Page

Edit [`src/app/page.tsx`](./src/app/page.tsx) to:

- Change the headline
- Update feature descriptions
- Modify colors and styling
- Add your own content

### 2. Customize the Theme

Edit [`src/app/globals.css`](./src/app/globals.css) to:

- Change color scheme
- Adjust spacing
- Modify typography

### 3. Deploy to Production

When ready to go live:

1. Push your code to GitHub
2. Deploy to Vercel (free)
3. Add environment variables in Vercel
4. Get a public URL!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 🛠️ Useful Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint to check code quality

# Dependencies
npm install          # Install all dependencies
npm update           # Update dependencies
```

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use a different port:
npm run dev -- -p 3001
```

### "Cannot find module" Errors

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues

1. Check `.env.local` exists and has correct values
2. Verify Supabase project is active (not paused)
3. Check browser console for specific errors (F12)
4. Verify RLS policies are set up correctly

### TypeScript Errors

The TypeScript errors you see in VS Code are expected until you run `npm install`. They will disappear once all dependencies are installed.

## 📚 Documentation

- **Quick Start:** [QUICKSTART.md](./QUICKSTART.md) - Get running in 5 minutes
- **Main README:** [README.md](./README.md) - Complete project overview
- **Supabase Setup:** [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Detailed database guide
- **Deployment:** [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy to production

## 🆘 Getting Help

If you run into issues:

1. Check the troubleshooting sections in the docs
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Check [Supabase documentation](https://supabase.com/docs)
4. Search for similar issues on Stack Overflow
5. Open an issue on GitHub

## 🎉 Congratulations!

You've successfully set up EcoDeploy! You now have:

- ✅ A beautiful, modern landing page
- ✅ A working waitlist system
- ✅ Supabase database integration
- ✅ Dark mode with emerald accents
- ✅ Mobile-responsive design
- ✅ Production-ready code

**Now go build something amazing! 🌿**

---

**Remember:** This is Phase 1 (Waitlist). The actual carbon-aware deployment platform is coming in future phases. For now, focus on collecting emails and building your audience!
