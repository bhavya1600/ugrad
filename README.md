# UGrad Advisor 🎓

An AI-powered chatbot specialized in advising Indian students who want to pursue education abroad. Built with Next.js, Supabase, and OpenRouter AI.

## Features

- 🤖 **AI-Powered Guidance**: Uses OpenRouter API with customizable models (Claude, GPT-4, etc.)
- 🎨 **Modern UI**: ChatGPT-inspired interface with smooth animations
- 🌓 **Dark/Light Mode**: Toggle between themes with persistent preference
- 🔐 **User Authentication**: Secure login and signup with Supabase
- 💬 **Chat History**: Full session management - view, continue, and delete previous chats
- 📂 **Sidebar Navigation**: Easy access to all your conversations with collapsible sidebar
- 🔄 **Session Continuity**: Resume any previous conversation with full context
- 📊 **Token Tracking**: Monitor your API usage and token consumption
- ⚙️ **Configurable**: Easy YAML configuration for API settings and system prompts
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices with adaptive sidebar

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: OpenRouter API (supports multiple models)
- **Styling**: Tailwind CSS with dark mode support
- **Markdown**: React Markdown with syntax highlighting

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account ([supabase.com](https://supabase.com))
- An OpenRouter API key ([openrouter.ai](https://openrouter.ai))

### Installation

1. **Clone the repository** (or you're already here!)

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up Supabase:**

   - Create a new project on [Supabase](https://supabase.com)
   - Go to SQL Editor and run the contents of `supabase-schema.sql`
   - Get your project URL and anon key from Settings > API

4. **Configure environment variables:**
   Create a `.env.local` file in the root directory:

   ```env
   # OpenRouter API Key
   OPENROUTER_API_KEY=your_openrouter_api_key_here

   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # App URL
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Customize configuration (optional):**
   Edit `config.yaml` to change:

   - AI model (e.g., GPT-4, Claude, Gemini)
   - Model parameters (temperature, max tokens, etc.)
   - System prompt
   - App settings

6. **Run the development server:**

   ```bash
   npm run dev
   ```

7. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Configuration

### config.yaml

The `config.yaml` file allows you to customize:

- **API Settings**: URL and model selection
- **Model Parameters**: Temperature, max tokens, top_p, etc.
- **System Prompt**: Customize the AI's behavior and expertise
- **App Settings**: Name, description, and feature flags

### Supported Models

OpenRouter supports many models. Some popular options:

- `anthropic/claude-3.5-sonnet` (default)
- `anthropic/claude-3-opus`
- `openai/gpt-4-turbo-preview`
- `openai/gpt-3.5-turbo`
- `google/gemini-pro`

Check [OpenRouter's models page](https://openrouter.ai/models) for the full list.

## Database Schema

The application uses three main tables:

1. **chat_sessions**: Stores chat session metadata
2. **chat_messages**: Stores individual messages
3. **token_usage**: Tracks API token consumption

All tables have Row Level Security (RLS) enabled to ensure users can only access their own data.

## Features in Detail

### Authentication

- Email/password authentication via Supabase
- Secure session management
- Protected routes

### Chat Interface

- Real-time messaging with AI
- Markdown rendering with syntax highlighting
- Message history
- Auto-scrolling
- Typing indicators

### Dark Mode

- System preference detection
- Manual toggle
- Persistent preference in localStorage
- Smooth transitions

### Token Tracking

- Per-message token usage
- User-level statistics
- Session-level tracking
- Database view for analytics

## Project Structure

```
ugrad/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Chat API endpoint
│   ├── login/
│   │   └── page.tsx              # Login page
│   ├── signup/
│   │   └── page.tsx              # Signup page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main chat page
├── components/
│   ├── Chat.tsx                  # Main chat component
│   ├── ChatInput.tsx             # Message input
│   ├── ChatMessage.tsx           # Message display
│   ├── Header.tsx                # App header
│   └── ThemeProvider.tsx         # Theme context
├── lib/
│   ├── config.ts                 # Configuration loader
│   └── supabase.ts               # Supabase client
├── config.yaml                   # App configuration
├── supabase-schema.sql           # Database schema
└── package.json
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set all environment variables from `.env.local` in your production environment.

## Customization Ideas

- Add voice input/output
- Implement chat export functionality
- Add document upload for context
- Create admin dashboard for usage analytics
- Implement rate limiting
- Add more authentication providers (Google, GitHub, etc.)
- Create mobile apps using React Native
- Add chat sharing features
- Implement collaborative sessions

## Troubleshooting

### "Failed to get response from AI"

- Check your OpenRouter API key
- Verify you have credits in your OpenRouter account
- Check the model name in config.yaml

### "Authentication error"

- Verify Supabase URL and keys
- Check if RLS policies are properly set up
- Ensure email confirmation is disabled in Supabase (or handle it)

### Database errors

- Make sure you ran the SQL schema in Supabase
- Verify RLS policies are enabled
- Check table permissions

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes.

## Support

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for Indian students aspiring to study abroad**
