# 🌿 EcoDeploy: Carbon-Neutral Cloud PaaS

The first deployment platform that optimizes for **Software Carbon Intensity (SCI)**.

## 🚀 Status: Phase 1 (Waitlist)
We are currently in the R&D phase, building the world's first carbon-aware scheduling engine.

## 🛠 Tech Stack
- **Frontend:** Next.js 15 (App Router)
- **UI:** ShadcnUI + Tailwind CSS
- **Backend:** Supabase (PostgreSQL)
- **Sustainability Logic:** Carbon Aware SDK (Coming Soon)

## 📅 Roadmap
- [x] Brand Identity & UI Design
- [x] Waitlist Landing Page
- [ ] Carbon-Aware Scheduling PoC
- [ ] Beta Launch (Q3 2026)

## 🔧 Local Development
1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` and add your Supabase keys:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

3. Run the dev server:

```bash
npm run dev
```

## 🚀 Deployment
- Push the repository to GitHub and connect it to Vercel. Vercel will auto-detect Next.js and deploy.
- Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to your Vercel project environment variables.

## 🧭 Notes
- The waitlist feature uses Supabase. See `src/app/actions.ts` for the server action that inserts emails into the `waitlist` table.
- See `SUPABASE_SETUP.md` for instructions to create the `waitlist` table and policies in Supabase.

---

If you'd like, I can create a git commit for these changes and help prepare the repository for the initial push to GitHub.
# 🌿 EcoDeploy: Carbon-Neutral Cloud PaaS

The first deployment platform that optimizes for **Software Carbon Intensity (SCI)**.

## 🚀 Status: Phase 1 (Waitlist)

We are currently in the R&D phase, building the world's first carbon-aware scheduling engine.

## 🛠 Tech Stack

- **Frontend:** Next.js 15 (App Router)
- **UI:** ShadcnUI + Tailwind CSS
- **Backend:** Supabase (PostgreSQL)
- **Sustainability Logic:** Carbon Aware SDK (Coming Soon)

## 📅 Roadmap

- [x] Brand Identity & UI Design
- [x] Waitlist Landing Page
- [ ] Carbon-Aware Scheduling PoC
- [ ] Beta Launch (Q3 2026)

# 🌿 EcoDeploy: Carbon-Neutral Cloud PaaS

The first deployment platform that optimizes for **Software Carbon Intensity (SCI)**.

![EcoDeploy Banner](https://img.shields.io/badge/Status-Phase%201%20Waitlist-emerald?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?style=for-the-badge&logo=supabase)

## 🚀 Status: Phase 1 (Waitlist)

We are currently in the R&D phase, building the world's first carbon-aware scheduling engine.

**Live Demo:** [Coming Soon]

## 🎯 Mission

Deploy code, not carbon. EcoDeploy is revolutionizing cloud deployments by making sustainability a first-class citizen. We automatically optimize your deployments to minimize environmental impact without compromising performance.

## ✨ Features

### 🌍 Carbon-Aware Scheduling

Automatically deploy during low-carbon grid hours. Our AI engine analyzes real-time electricity data to minimize your deployment's carbon footprint.

### 📊 Real-time SCI Tracking

Monitor your Software Carbon Intensity in real-time. Get actionable insights and recommendations to reduce emissions across your entire infrastructure.

### 🏆 Green Badge Certification

Earn verified carbon-neutral badges for your projects. Show your users you care about sustainability with transparent, auditable metrics.

## 🛠 Tech Stack

- **Frontend:** Next.js 15 (App Router) + TypeScript
- **UI:** ShadcnUI + Tailwind CSS
- **Backend:** Supabase (PostgreSQL)
- **Styling:** Dark mode with emerald green accents
- **Icons:** Lucide React
- **Sustainability Logic:** Carbon Aware SDK (Coming Soon)

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Supabase account ([Sign up free](https://supabase.com))

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/ecodeploy-web.git
   cd ecodeploy-web
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Setup Supabase**

   a. Create a new project on [Supabase](https://app.supabase.com)

   b. Create the `waitlist` table:

   ```sql
   CREATE TABLE waitlist (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     email TEXT UNIQUE NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Add index for faster lookups
   CREATE INDEX idx_waitlist_email ON waitlist(email);

   -- Enable Row Level Security (optional but recommended)
   ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

   -- Create policy to allow inserts
   CREATE POLICY "Allow public inserts" ON waitlist
     FOR INSERT TO anon
     WITH CHECK (true);
   ```

4. **Configure environment variables**

   Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/ecodeploy-web.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js
   - Add your environment variables in the Vercel dashboard:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click "Deploy"

3. **Your site is live!** 🎉

   Vercel will provide you with a URL like `ecodeploy.vercel.app`

## 📁 Project Structure

```
ecodeploy-web/
├── src/
│   ├── app/
│   │   ├── actions.ts          # Server Actions for waitlist
│   │   ├── globals.css         # Global styles with dark theme
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   ├── components/
│   │   ├── ui/                 # ShadcnUI components
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── input.tsx
│   │   └── waitlist-form.tsx   # Waitlist form component
│   └── lib/
│       ├── supabase.ts         # Supabase client
│       └── utils.ts            # Utility functions
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── components.json             # ShadcnUI configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## 📅 Roadmap

- [x] Brand Identity & UI Design
- [x] Waitlist Landing Page
- [x] Supabase Integration
- [ ] Carbon-Aware Scheduling PoC
- [ ] Real-time SCI Dashboard
- [ ] Green Badge System
- [ ] Beta Launch (Q3 2026)
- [ ] Public API Release
- [ ] Enterprise Features

## 🤝 Contributing

We welcome contributions! This is an open-source project aimed at making cloud deployments more sustainable.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Support

If you believe in sustainable software development, please:

- ⭐ Star this repository
- 🐦 Share on social media
- 💚 Join our waitlist

## 📧 Contact

- **Website:** [Coming Soon]
- **Email:** hello@ecodeploy.dev
- **Twitter:** [@EcoDeploy](https://twitter.com/ecodeploy)
- **LinkedIn:** [EcoDeploy](https://linkedin.com/company/ecodeploy)

---

<p align="center">
  <strong>Built with 💚 for a sustainable future</strong>
  <br>
  Powered by renewable energy and sustainable practices
</p>
#   E c o D e p l o y  
 