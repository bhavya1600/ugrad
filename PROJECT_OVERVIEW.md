# UGrad Advisor - Project Overview

## What You've Built

A production-ready AI chatbot web application that specializes in advising Indian students who want to study abroad. This is a full-stack application with authentication, database storage, and AI integration.

## Architecture

### Frontend (Next.js 14 + React + TypeScript)

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with dark mode support
- **UI Components**: Custom React components with animations
- **State Management**: React hooks and context API

### Backend (Next.js API Routes)

- **API Routes**: Next.js serverless functions
- **AI Integration**: OpenRouter API (supports 100+ models)
- **Configuration**: YAML-based settings
- **Error Handling**: Comprehensive error management

### Database (Supabase/PostgreSQL)

- **Authentication**: Email/password with Supabase Auth
- **Tables**: 3 main tables (sessions, messages, token_usage)
- **Security**: Row Level Security (RLS) policies
- **Real-time**: Built-in support for real-time features

## File Structure Explained

```
ugrad/
├── app/                          # Next.js 14 App Router
│   ├── api/
│   │   └── chat/
│   │       └── route.ts         # AI chat endpoint
│   ├── login/page.tsx           # Login page
│   ├── signup/page.tsx          # Signup page
│   ├── page.tsx                 # Main chat interface
│   ├── layout.tsx               # Root layout with theme
│   └── globals.css              # Global styles
│
├── components/                   # Reusable React components
│   ├── Chat.tsx                 # Main chat container
│   ├── ChatInput.tsx            # Message input field
│   ├── ChatMessage.tsx          # Message display with markdown
│   ├── Header.tsx               # Top navigation bar
│   └── ThemeProvider.tsx        # Dark/light mode context
│
├── lib/                         # Utility libraries
│   ├── supabase.ts             # Supabase client & types
│   └── config.ts               # YAML config loader
│
├── config.yaml                  # Application configuration
├── supabase-schema.sql         # Database schema
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind CSS config
├── next.config.js              # Next.js config
│
└── Documentation
    ├── README.md               # Full documentation
    ├── QUICKSTART.md          # 5-minute setup guide
    ├── SETUP.md               # Detailed setup instructions
    └── PROJECT_OVERVIEW.md    # This file
```

## Key Features Implemented

### ✅ 1. AI Chat Interface

- **Location**: `components/Chat.tsx`, `components/ChatMessage.tsx`
- Real-time messaging with AI
- Markdown rendering with code syntax highlighting
- Auto-scrolling to latest messages
- Loading states and animations
- Welcome screen with feature highlights

### ✅ 2. Authentication System

- **Location**: `app/login/page.tsx`, `app/signup/page.tsx`
- Email/password authentication
- Secure session management
- Protected routes
- Auto-redirect for unauthorized users

### ✅ 3. OpenRouter Integration

- **Location**: `app/api/chat/route.ts`
- Configurable AI models (GPT-4, Claude, etc.)
- System prompt for specialized advice
- Token usage tracking
- Error handling and fallbacks

### ✅ 4. Dark/Light Mode

- **Location**: `components/ThemeProvider.tsx`, `components/Header.tsx`
- System preference detection
- Manual toggle button
- Persistent preference (localStorage)
- Smooth color transitions

### ✅ 5. Supabase Integration

- **Location**: `lib/supabase.ts`, `supabase-schema.sql`
- User authentication
- Chat history storage
- Token usage tracking
- Row Level Security (RLS)

### ✅ 6. Configuration System

- **Location**: `config.yaml`, `lib/config.ts`
- YAML-based configuration
- Customizable AI parameters
- System prompt management
- Easy model switching

### ✅ 7. Responsive Design

- Mobile-friendly interface
- Adaptive layouts
- Touch-optimized controls
- Smooth animations

### ✅ 8. Token Tracking

- **Location**: `supabase-schema.sql` (token_usage table)
- Per-message tracking
- User statistics
- Session-level analytics
- Database views for reporting

## Database Schema

### `chat_sessions`

Stores chat session metadata:

- `id`: UUID primary key
- `user_id`: Reference to auth.users
- `title`: Session title (first message preview)
- `created_at`, `updated_at`: Timestamps

### `chat_messages`

Stores individual messages:

- `id`: UUID primary key
- `user_id`: Reference to auth.users
- `session_id`: Reference to chat_sessions
- `role`: 'user' | 'assistant' | 'system'
- `content`: Message text
- `tokens_used`: Optional token count
- `created_at`: Timestamp

### `token_usage`

Tracks API usage:

- `id`: UUID primary key
- `user_id`: Reference to auth.users
- `session_id`: Reference to chat_sessions
- `prompt_tokens`: Input tokens
- `completion_tokens`: Output tokens
- `total_tokens`: Sum of both
- `created_at`: Timestamp

### Security

- All tables have Row Level Security (RLS) enabled
- Users can only access their own data
- Policies enforce user isolation
- Secure by default

## Configuration Options

### `config.yaml` Structure

```yaml
api:
  url: "API endpoint"
  model: "Model identifier"

parameters:
  temperature: 0.0-2.0 (creativity)
  max_tokens: Max response length
  top_p: Nucleus sampling
  frequency_penalty: Repeat penalty
  presence_penalty: Topic diversity

system_prompt: |
  The AI's instructions and behavior

app:
  name: "App name"
  description: "App description"
  max_message_length: Character limit
  enable_chat_history: true/false
```

## Technology Decisions

### Why Next.js?

- Full-stack in one framework
- Built-in API routes
- Server-side rendering (SSR)
- Great performance
- Easy deployment

### Why Supabase?

- PostgreSQL database
- Built-in authentication
- Real-time subscriptions
- Row Level Security
- Free tier available
- Easy to use

### Why OpenRouter?

- Access to 100+ AI models
- Single API for multiple providers
- Competitive pricing
- Good reliability
- Easy model switching

### Why Tailwind CSS?

- Utility-first approach
- Built-in dark mode
- Small bundle size
- Highly customizable
- Great developer experience

## Environment Variables

Required in `.env.local`:

```env
# OpenRouter - Get from https://openrouter.ai/keys
OPENROUTER_API_KEY=sk-or-v1-...

# Supabase - Get from project settings
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Development Workflow

1. **Start Development Server**

   ```bash
   npm run dev
   ```

2. **Make Changes**

   - Edit components in `components/`
   - Modify pages in `app/`
   - Update config in `config.yaml`

3. **Test Changes**

   - Browser auto-reloads
   - Check console for errors
   - Test in light and dark mode

4. **Check Database**
   - View data in Supabase dashboard
   - Check Table Editor
   - Review logs

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy automatically

### Other Platforms

- Netlify: Full support
- Railway: Full support
- Self-hosted: Docker support possible

## Customization Guide

### Change AI Model

Edit `config.yaml`:

```yaml
api:
  model: "openai/gpt-4-turbo-preview"
```

### Modify System Prompt

Edit `config.yaml`:

```yaml
system_prompt: |
  Your custom instructions here
```

### Adjust UI Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your color palette
  }
}
```

### Add New Features

1. Create component in `components/`
2. Import in relevant page
3. Update database schema if needed
4. Add API routes if needed

## API Endpoints

### POST `/api/chat`

Send message to AI and get response.

**Request Body:**

```json
{
  "messages": [...previous messages],
  "newMessage": "user's new message",
  "sessionId": "session-uuid"
}
```

**Response:**

```json
{
  "message": "AI response",
  "tokensUsed": 150
}
```

## Performance Considerations

- Messages are paginated (can add infinite scroll)
- Markdown rendering is optimized
- Images and assets are optimized by Next.js
- API routes are serverless (auto-scaling)
- Database queries use indexes
- Token tracking is async

## Security Features

- Environment variables for secrets
- Row Level Security in database
- HTTPS in production
- CSRF protection (Next.js built-in)
- SQL injection protection (Supabase)
- XSS protection (React escaping)

## Future Enhancement Ideas

1. **Chat Management**

   - List previous chats
   - Search chat history
   - Export conversations
   - Share chats

2. **Advanced Features**

   - Voice input/output
   - Document upload
   - Image generation
   - Multi-language support

3. **Analytics**

   - Usage dashboard
   - Token cost tracking
   - Popular questions
   - User insights

4. **Collaboration**

   - Share sessions
   - Team workspaces
   - Admin panel

5. **Mobile Apps**
   - React Native app
   - Progressive Web App (PWA)
   - Native mobile features

## Testing

### Manual Testing Checklist

- [ ] Sign up new user
- [ ] Log in existing user
- [ ] Send chat messages
- [ ] Toggle dark mode
- [ ] Check mobile responsiveness
- [ ] Test markdown rendering
- [ ] Verify token tracking
- [ ] Test logout

### Automated Testing (Future)

- Unit tests with Jest
- Integration tests with Playwright
- E2E tests with Cypress

## Monitoring

### In Development

- Browser console for errors
- Next.js terminal output
- Supabase logs
- Network tab for API calls

### In Production

- Vercel Analytics
- Supabase Dashboard
- OpenRouter usage dashboard
- Error tracking (Sentry, etc.)

## Cost Estimates

### Development (Free Tier)

- Supabase: Free (500MB database)
- Vercel: Free (100GB bandwidth)
- OpenRouter: Pay per use (~$0.01-0.10 per chat)

### Small Scale Production

- Supabase: Free-$25/month
- Vercel: Free-$20/month
- OpenRouter: $10-50/month
- **Total**: ~$10-95/month

## Support Resources

- **Next.js**: https://nextjs.org/docs
- **Supabase**: https://supabase.com/docs
- **OpenRouter**: https://openrouter.ai/docs
- **Tailwind**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

## License

MIT License - Free to use and modify.

---

**You now have a complete, production-ready AI chatbot!** 🎉

Start it with `npm run dev` and begin chatting!
