# 🗄️ Supabase Setup Guide for EcoDeploy

This guide will walk you through setting up Supabase for the EcoDeploy waitlist feature.

## 📋 Prerequisites

- A Supabase account (free tier is sufficient)
- Basic understanding of SQL

## 🚀 Step-by-Step Setup

### 1. Create a Supabase Project

1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Click "New Project"
3. Fill in the details:
   - **Name:** EcoDeploy (or your preferred name)
   - **Database Password:** Choose a strong password (save this!)
   - **Region:** Select the closest region to your users
   - **Pricing Plan:** Free tier is perfect for getting started
4. Click "Create new project"
5. Wait 2-3 minutes for your project to be provisioned

### 2. Create the Waitlist Table

1. In your Supabase dashboard, click on the **SQL Editor** in the left sidebar
2. Click "New Query"
3. Copy and paste the following SQL:

```sql
-- Create the waitlist table
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add index for faster email lookups
CREATE INDEX idx_waitlist_email ON waitlist(email);

-- Add index for sorting by creation date
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for the waitlist form)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT TO anon
  WITH CHECK (true);

-- Create policy to allow authenticated users to read (optional, for admin dashboard)
CREATE POLICY "Allow authenticated reads" ON waitlist
  FOR SELECT TO authenticated
  USING (true);
```

4. Click "Run" or press `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (Mac)
5. You should see "Success. No rows returned" - this is correct!

### 3. Verify the Table

1. Click on the **Table Editor** in the left sidebar
2. You should see the `waitlist` table listed
3. Click on it to view the structure:
   - `id` (uuid, primary key)
   - `email` (text, unique)
   - `created_at` (timestamp with time zone)

### 4. Get Your API Credentials

1. Click on the **Settings** icon (gear icon) in the left sidebar
2. Click on **API** in the settings menu
3. You'll see two important values:

   **Project URL:**

   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```

   **anon public key:**

   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

4. Copy both of these values

### 5. Configure Your Environment Variables

1. In your EcoDeploy project, create a `.env.local` file:

   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` and add your credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

3. Save the file

### 6. Test the Connection

1. Start your development server:

   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Try submitting an email in the waitlist form

4. Go back to Supabase → **Table Editor** → `waitlist`

5. You should see your test email in the table! 🎉

## 🔒 Security Best Practices

### Row Level Security (RLS)

The setup above enables RLS with two policies:

1. **Public Inserts:** Anyone can add emails to the waitlist
2. **Authenticated Reads:** Only authenticated users can view the waitlist

This means:

- ✅ Users can join the waitlist
- ❌ Users cannot view other people's emails
- ✅ You (as admin) can view all emails when authenticated

### Additional Security (Optional)

If you want to add rate limiting to prevent spam:

```sql
-- Add a rate limiting function (requires pg_cron extension)
CREATE OR REPLACE FUNCTION check_rate_limit()
RETURNS TRIGGER AS $$
BEGIN
  IF (
    SELECT COUNT(*)
    FROM waitlist
    WHERE created_at > NOW() - INTERVAL '1 hour'
  ) > 100 THEN
    RAISE EXCEPTION 'Rate limit exceeded. Please try again later.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
CREATE TRIGGER rate_limit_trigger
  BEFORE INSERT ON waitlist
  FOR EACH ROW
  EXECUTE FUNCTION check_rate_limit();
```

## 📊 Viewing Your Waitlist

### Option 1: Supabase Dashboard

1. Go to **Table Editor** → `waitlist`
2. View all emails and when they joined
3. Export to CSV if needed

### Option 2: SQL Query

Run this query in the SQL Editor to get statistics:

```sql
-- Get total count
SELECT COUNT(*) as total_signups FROM waitlist;

-- Get signups by day
SELECT
  DATE(created_at) as signup_date,
  COUNT(*) as signups
FROM waitlist
GROUP BY DATE(created_at)
ORDER BY signup_date DESC;

-- Get recent signups
SELECT email, created_at
FROM waitlist
ORDER BY created_at DESC
LIMIT 10;
```

## 🚀 Deploying to Production

When deploying to Vercel:

1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add the same two variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Redeploy your application

## 🆘 Troubleshooting

### "Failed to join waitlist" Error

**Possible causes:**

1. Environment variables not set correctly
2. Supabase project not fully provisioned
3. RLS policies blocking inserts

**Solutions:**

1. Double-check your `.env.local` file
2. Wait a few minutes and try again
3. Verify RLS policies in Supabase dashboard

### "Email already exists" Error

This is expected behavior! The table has a UNIQUE constraint on the email column to prevent duplicate signups.

### Cannot see data in Supabase

1. Make sure you're looking at the correct project
2. Check the **Table Editor** not the SQL Editor
3. Try refreshing the page

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)

## 💡 Next Steps

Once your waitlist is working:

1. Set up email notifications when someone joins
2. Create an admin dashboard to view signups
3. Export emails for your email marketing tool
4. Add analytics to track conversion rates

---

**Need help?** Open an issue on GitHub or reach out to the community!
