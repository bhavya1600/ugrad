# Changelog

All notable changes to UGrad Advisor will be documented in this file.

## [1.1.1] - 2025-10-24

### 🐛 Fixed

- **Empty Chat Sessions**: Fixed issue where empty "New Chat" sessions appeared in sidebar
  - Sessions now only created when first message is sent (lazy creation)
  - Sidebar filters out sessions with no messages
  - Added cleanup API endpoint for existing empty sessions
- **Database Efficiency**: Reduced unnecessary session creation and database writes

### ✨ Added

- **Cleanup Utility**: `/api/cleanup-empty-sessions` endpoint to remove empty sessions
- **Better State Management**: Added `isNewSession` tracking in Chat component

---

## [1.1.0] - 2025-10-24

### ✨ Added

- **Chat History Sidebar**: Full-featured sidebar showing all previous conversations
  - View all past chats organized by date
  - Click to continue any previous conversation
  - Delete unwanted chats with confirmation
  - Shows chat titles (preview of first message)
  - Displays timestamps (Today, Yesterday, or date)
- **Session Management**: Complete session continuity
  - Create new chat sessions
  - Resume previous conversations with full context
  - Automatic session creation on first message
  - Session titles auto-generated from first message
- **Mobile Responsive Sidebar**:

  - Collapsible sidebar with smooth animations
  - Hamburger menu button in header (mobile only)
  - Overlay background when sidebar is open
  - Auto-closes after chat selection
  - Touch-optimized interface

- **Enhanced UI/UX**:
  - Active chat highlighting in sidebar
  - Hover effects on chat items
  - Delete button appears on hover
  - Loading states for chat history
  - Smooth transitions and animations
  - Better spacing and typography

### 🔧 Improved

- **Chat Component**: Refactored to support session switching
- **Header Component**: Added sidebar toggle button for mobile
- **Database Queries**: Optimized chat history loading
- **State Management**: Better handling of current session

### 📝 Documentation

- Added FEATURES.md with detailed feature guide
- Updated README.md with new features
- Created CHANGELOG.md for version tracking

### 🐛 Fixed

- Markdown formatting in AI responses (added @tailwindcss/typography)
- Typography styling for headings, lists, and code blocks
- Dark mode support for all text elements
- Proper prose classes for better readability

---

## [1.0.0] - 2025-10-24

### 🎉 Initial Release

#### Core Features

- **AI Chat Interface**: Real-time messaging with AI advisor
- **OpenRouter Integration**: Support for multiple AI models
- **User Authentication**: Email/password login and signup
- **Dark/Light Mode**: System preference detection and manual toggle
- **YAML Configuration**: Easy model and prompt customization
- **Token Tracking**: Monitor API usage and costs
- **Responsive Design**: Mobile-friendly interface

#### Components

- Chat interface with message history
- Login and signup pages
- Header with theme toggle and user menu
- Message input with auto-resize
- Markdown rendering with syntax highlighting

#### Database

- Supabase integration
- User authentication
- Chat sessions storage
- Message history
- Token usage tracking
- Row Level Security (RLS)

#### Documentation

- Comprehensive README
- Quick start guide
- Detailed setup instructions
- Project overview
- Troubleshooting guide

---

## Future Releases

### Planned Features

- 🔍 **Search**: Search through chat history
- 📁 **Folders**: Organize chats into folders
- 🏷️ **Tags**: Add tags to conversations
- ✏️ **Rename**: Edit chat titles manually
- 📤 **Export**: Download chat conversations
- 🔗 **Share**: Share chat links with others
- 📊 **Analytics**: Usage statistics dashboard
- 🎤 **Voice**: Voice input and output
- 📎 **Attachments**: Upload documents for context
- 🌐 **i18n**: Multi-language support
- 🔔 **Notifications**: Real-time updates
- 👥 **Collaboration**: Shared workspaces

### Under Consideration

- Real-time typing indicators
- Message reactions
- Chat templates
- Quick replies
- Saved responses
- API rate limiting UI
- Admin dashboard
- User preferences panel
- Custom AI personalities

---

## Version History

| Version | Date       | Description                         |
| ------- | ---------- | ----------------------------------- |
| 1.1.0   | 2025-10-24 | Chat history and session management |
| 1.0.0   | 2025-10-24 | Initial release                     |

---

## Contributing

Want to contribute? Feel free to submit issues and pull requests!

## Support

For questions or issues, please refer to:

- [README.md](./README.md) - General documentation
- [SETUP.md](./SETUP.md) - Setup and troubleshooting
- [FEATURES.md](./FEATURES.md) - Feature guide
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) - Technical details
