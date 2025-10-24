# UGrad Advisor - Features Guide

## 🆕 Chat History & Session Management

Your chatbot now has a complete chat history system, just like ChatGPT!

### Key Features

#### 1. **Sidebar with Chat History**

- View all your previous conversations
- Conversations are sorted by most recent
- Each chat shows:
  - Title (preview of first message)
  - Time (Today, Yesterday, or date)
  - Chat icon for easy identification

#### 2. **Session Continuity**

- Click any previous chat to continue that conversation
- All message history is preserved
- Context is maintained when you return to a chat
- Seamless experience across sessions

#### 3. **New Chat Button**

- Start a fresh conversation anytime
- Prominent "New Chat" button at the top of sidebar
- Automatically creates a new session
- Previous chats remain saved

#### 4. **Delete Chats**

- Hover over any chat in the sidebar
- Click the trash icon to delete
- Confirmation prompt prevents accidental deletion
- Deleted chats are permanently removed

#### 5. **Mobile Responsive**

- Sidebar automatically collapses on mobile
- Hamburger menu button in header (mobile only)
- Tap to open/close sidebar
- Overlay background for better UX
- Sidebar auto-closes after selecting a chat

#### 6. **Visual Indicators**

- Current active chat is highlighted
- Hover effects for better interactivity
- Loading states for chat history
- Smooth animations and transitions

### How It Works

#### Starting a New Chat

1. Click "New Chat" button in sidebar
2. Or just start typing if no session exists
3. First message becomes the chat title
4. Session is automatically created and saved

#### Continuing Previous Chats

1. Open sidebar (always visible on desktop)
2. Click any previous chat
3. History loads automatically
4. Continue the conversation

#### Deleting Chats

1. Hover over a chat in the sidebar
2. Click the red trash icon
3. Confirm deletion
4. Chat is removed from history

### Technical Details

#### Database Schema

All chats are stored in Supabase:

- **chat_sessions**: Session metadata (title, timestamps)
- **chat_messages**: All messages (user and AI)
- **token_usage**: API usage tracking per session

#### Auto-Save

- Every message is automatically saved
- Session titles update with first message
- Timestamps update with each new message
- No manual save needed

#### Privacy & Security

- Row Level Security (RLS) enabled
- Users can only see their own chats
- Secure user isolation
- Data encrypted at rest

### Usage Tips

#### Organize Your Chats

- Each new topic? Start a new chat
- Keep related questions in same session
- Use descriptive first messages (becomes title)

#### Mobile Usage

- Tap hamburger menu to access history
- Swipe-friendly interface
- Optimized for touch screens

#### Performance

- Fast chat loading
- Efficient database queries
- Indexed for quick searches
- Minimal API calls

### Keyboard Shortcuts

- **Enter**: Send message
- **Shift + Enter**: New line in message
- **ESC** (mobile): Close sidebar

### Visual Layout

```
┌─────────────────────────────────────────────────┐
│  Header (Logo, Theme Toggle, Sign Out)         │
├───────────┬─────────────────────────────────────┤
│           │                                     │
│ Sidebar   │  Chat Area                          │
│           │                                     │
│ [New]     │  Welcome / Messages                 │
│           │                                     │
│ Chat 1    │  ↓                                  │
│ Chat 2    │  [Message Input]                    │
│ Chat 3    │                                     │
│           │                                     │
└───────────┴─────────────────────────────────────┘
```

### Feature Comparison

| Feature            | Before            | Now                  |
| ------------------ | ----------------- | -------------------- |
| Chat History       | ❌ None           | ✅ Full history      |
| Continue Chats     | ❌ No             | ✅ Yes               |
| Delete Chats       | ❌ No             | ✅ Yes               |
| Session Management | ❌ Single session | ✅ Multiple sessions |
| Mobile Sidebar     | ❌ N/A            | ✅ Collapsible       |
| Search Chats       | ❌ No             | 🚧 Coming soon       |

### Coming Soon

- 🔍 Search through chat history
- 📁 Folders/categories for chats
- 🏷️ Tags for better organization
- 📤 Export chat conversations
- 🔗 Share chat links
- 📊 Usage statistics dashboard

### Troubleshooting

#### Sidebar Not Showing

- Check if you're on mobile (look for hamburger menu)
- Try refreshing the page
- Check browser console for errors

#### Chats Not Loading

- Verify Supabase connection
- Check database tables exist
- Review RLS policies
- Check browser network tab

#### Can't Delete Chat

- Ensure you're logged in
- Check database permissions
- Try refreshing and retry

#### Session Not Saving

- Check OpenRouter API response
- Verify database write permissions
- Review browser console logs

### Best Practices

1. **Start New Chats for New Topics**

   - Keeps conversations organized
   - Easier to find later
   - Better context for AI

2. **Use Descriptive First Messages**

   - Becomes your chat title
   - Makes finding chats easier
   - Better organization

3. **Delete Old/Test Chats**

   - Keeps sidebar clean
   - Improves loading speed
   - Better user experience

4. **Continue Related Conversations**
   - Maintains context
   - AI remembers previous discussion
   - More coherent responses

### FAQ

**Q: How many chats can I have?**
A: Unlimited! (Subject to database limits)

**Q: Are chats synced across devices?**
A: Yes! Login from any device to access your chats.

**Q: Can I recover deleted chats?**
A: No, deletion is permanent. Delete carefully!

**Q: Do chats expire?**
A: No, they're stored indefinitely.

**Q: Can I rename chats?**
A: Not yet, but coming soon! Title is auto-generated from first message.

**Q: How much storage do chats use?**
A: Minimal. Text is very lightweight. Thousands of chats = few MB.

---

**Enjoy your enhanced chatbot experience!** 🎉

For more information, see [README.md](./README.md) or [SETUP.md](./SETUP.md)
