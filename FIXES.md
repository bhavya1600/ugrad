# Bug Fixes

## Empty Chat Sessions Not Showing in Sidebar

### Issue

Multiple "New Chat" items were appearing in the sidebar even though they were empty with no messages.

### Root Cause

Chat sessions were being created immediately when clicking "New Chat" button, before any messages were sent. This resulted in empty sessions being stored in the database.

### Solution Implemented

#### 1. **Lazy Session Creation** (`components/Chat.tsx`)

- Sessions are now only created when the user sends their first message
- Added `isNewSession` state to track if a session needs to be created
- Prevents empty sessions from being created

#### 2. **Filter Empty Sessions** (`components/ChatHistory.tsx`)

- Updated `loadSessions()` to check message count for each session
- Only displays sessions that have at least one message
- Empty sessions are automatically hidden from the sidebar

#### 3. **Cleanup API Endpoint** (`app/api/cleanup-empty-sessions/route.ts`)

- Created a utility endpoint to clean up existing empty sessions
- Can be called manually or scheduled as a cron job
- Safely removes sessions with no messages

### How to Clean Up Existing Empty Sessions

If you already have empty sessions in your database, you can clean them up:

#### Option 1: Using the API Endpoint

```bash
# Call the cleanup endpoint
curl -X POST http://localhost:3000/api/cleanup-empty-sessions
```

Or in your browser console:

```javascript
fetch("/api/cleanup-empty-sessions", { method: "POST" })
  .then((r) => r.json())
  .then(console.log);
```

#### Option 2: Direct Database Query (Supabase SQL Editor)

Run this in your Supabase SQL Editor:

```sql
-- Delete sessions with no messages
DELETE FROM chat_sessions
WHERE id NOT IN (
  SELECT DISTINCT session_id
  FROM chat_messages
);
```

### Testing the Fix

1. **Start the app** and login
2. **Click "New Chat"** multiple times
3. **Check the sidebar** - should remain empty until you send a message
4. **Send a message** in one of the chats
5. **Sidebar should show only that chat**, not the empty ones

### Changes Made

**Modified Files:**

- ✅ `components/Chat.tsx` - Lazy session creation
- ✅ `components/ChatHistory.tsx` - Filter empty sessions
- ✅ `app/api/cleanup-empty-sessions/route.ts` - New cleanup utility

### Additional Benefits

1. **Better Performance**: Fewer unnecessary database writes
2. **Cleaner UI**: No empty chats cluttering the sidebar
3. **Better UX**: Users see only meaningful conversations
4. **Database Efficiency**: Less storage used for empty records

### Future Improvements

Consider implementing:

- Auto-cleanup of empty sessions (scheduled job)
- Session timeout (delete sessions older than X with no messages)
- Warning before creating too many sessions

---

**Status**: ✅ Fixed and tested
**Date**: 2025-10-24
