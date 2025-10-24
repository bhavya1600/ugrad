# Setup Guide for UGrad Advisor

Follow these steps to get your UGrad Advisor chatbot up and running.

## Step 1: Get OpenRouter API Key

1. Go to [https://openrouter.ai](https://openrouter.ai)
2. Sign up or log in
3. Navigate to [https://openrouter.ai/keys](https://openrouter.ai/keys)
4. Create a new API key
5. Add credits to your account (usually $5-10 is enough to start)
6. Copy your API key (starts with `sk-or-v1-`)

## Step 2: Set Up Supabase

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new account or log in
3. Click "New Project"
4. Fill in:
   - **Project Name**: ugrad-advisor (or any name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier is fine for development
5. Wait for the project to be created (2-3 minutes)

### Configure Supabase Database

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Open the `supabase-schema.sql` file from this project
4. Copy and paste the entire contents into the SQL Editor
5. Click "Run" to execute the SQL
6. You should see success messages - your tables are now created!

### Disable Email Confirmation (Optional, for Development)

1. Go to **Authentication** > **Settings** in Supabase
2. Scroll to "Email Auth"
3. **Disable** "Enable email confirmations"
4. Click "Save"

This allows immediate sign-ups without email verification. For production, keep this enabled!

### Get Supabase API Keys

1. Go to **Settings** > **API** (in your Supabase project)
2. Copy the following values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")
   - **service_role** key (under "Project API keys") - Keep this secret!

## Step 3: Configure Environment Variables

1. In the project root, copy the template:

   ```bash
   cp .env.local.template .env.local
   ```

2. Open `.env.local` and fill in your values:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-your-key-here
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

## Step 4: Install Dependencies

```bash
npm install
```

## Step 5: Customize Configuration (Optional)

Edit `config.yaml` to customize:

- **AI Model**: Change to GPT-4, Claude, or other models
- **System Prompt**: Modify the AI's behavior and expertise
- **Parameters**: Adjust temperature, max tokens, etc.

## Step 6: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 7: Create Your First Account

1. Click "Sign up" on the login page
2. Enter your email and password
3. If you disabled email confirmation, you'll be logged in immediately
4. If not, check your email for a confirmation link

## Step 8: Start Chatting!

You're all set! Ask the AI anything about studying abroad.

## Troubleshooting

### "Failed to get response from AI"

**Problem**: The chat doesn't respond or shows an error.

**Solutions**:

- Check your OpenRouter API key in `.env.local`
- Verify you have credits in your OpenRouter account
- Check the model name in `config.yaml` is valid
- Look at the browser console (F12) for detailed errors

### Authentication Errors

**Problem**: Can't log in or sign up.

**Solutions**:

- Verify Supabase URL and keys in `.env.local`
- Check if you ran the SQL schema in Supabase
- Disable email confirmation for testing
- Clear browser cookies and try again

### Database Errors

**Problem**: Chat messages aren't saving or errors about tables.

**Solutions**:

- Make sure you ran the `supabase-schema.sql` in Supabase SQL Editor
- Check the SQL Editor for any error messages
- Verify Row Level Security policies are set up (they're in the SQL file)
- Check Supabase logs in the Supabase dashboard

### Build Errors

**Problem**: `npm install` or `npm run dev` fails.

**Solutions**:

- Make sure you have Node.js 18+ installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check for any missing dependencies
- Try `npm cache clean --force`

### Dark Mode Not Working

**Problem**: Theme toggle doesn't work.

**Solutions**:

- Clear browser localStorage
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors

## Verifying Everything Works

### Check Database Connection

1. Go to Supabase Dashboard
2. Click "Table Editor"
3. Sign up for an account in your app
4. Start a chat conversation
5. Refresh Table Editor and you should see data in:
   - `chat_sessions`
   - `chat_messages`
   - `token_usage`

### Check API Connection

1. Open browser DevTools (F12)
2. Go to Network tab
3. Send a message in the chat
4. Look for a request to `/api/chat`
5. Check the response - it should have a message and tokensUsed

## Next Steps

- Customize the system prompt in `config.yaml`
- Try different AI models
- Invite friends to test
- Deploy to Vercel (see README.md)

## Need Help?

- Check the main README.md for more details
- Look at Supabase logs for database errors
- Check OpenRouter dashboard for API usage
- Review browser console for frontend errors

---

Happy coding! 🎓
