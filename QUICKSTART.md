# Quick Start Guide - 5 Minutes to Running!

## Prerequisites Checklist

- [ ] Node.js 18+ installed ([download](https://nodejs.org))
- [ ] OpenRouter account with API key ([get one](https://openrouter.ai))
- [ ] Supabase account ([sign up](https://supabase.com))

## Step-by-Step Setup

### 1. Install Dependencies (1 minute)

```bash
npm install
```

### 2. Set Up Supabase (2 minutes)

1. Create project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → New Query
3. Copy contents from `supabase-schema.sql` and run it
4. Go to Settings → API and copy:
   - Project URL
   - `anon` key
   - `service_role` key

### 3. Create .env.local (1 minute)

Create a file named `.env.local` in the project root:

```env
OPENROUTER_API_KEY=your_openrouter_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Replace the placeholder values with your actual keys.

### 4. Run the App (1 minute)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Test It Out!

1. Click "Sign Up" and create an account
2. Start chatting with the AI advisor
3. Toggle dark mode with the moon/sun icon
4. Ask questions about studying abroad!

## That's It!

You now have a fully functional AI chatbot for study abroad advice.

## Sample Questions to Try

- "I want to study computer science in the US. What are my options?"
- "What's the difference between MS and MBA programs?"
- "How much does it cost to study in Canada?"
- "What are the requirements for studying in Germany?"
- "Tell me about scholarships for Indian students in the UK"

## Next Steps

- Read [README.md](./README.md) for detailed documentation
- Read [SETUP.md](./SETUP.md) for troubleshooting
- Customize `config.yaml` to change AI behavior
- Deploy to Vercel for production use

## Common Issues

**"Failed to connect to Supabase"**
→ Check your Supabase URL and keys in `.env.local`

**"API key invalid"**
→ Verify your OpenRouter API key and add credits

**"Can't sign up"**
→ Make sure you ran the SQL schema in Supabase

Need more help? Check [SETUP.md](./SETUP.md) for detailed troubleshooting.
