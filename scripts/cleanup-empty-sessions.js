#!/usr/bin/env node

/**
 * Cleanup Empty Chat Sessions
 * 
 * This script removes all chat sessions that have no messages.
 * Run this if you have accumulated empty "New Chat" sessions in your database.
 * 
 * Usage:
 *   node scripts/cleanup-empty-sessions.js
 * 
 * Or via npm:
 *   npm run cleanup:sessions
 */

async function cleanupEmptySessions() {
  const apiUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  
  console.log('🧹 Starting cleanup of empty chat sessions...\n')
  
  try {
    const response = await fetch(`${apiUrl}/api/cleanup-empty-sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const data = await response.json()

    if (response.ok) {
      console.log('✅ Success!')
      console.log(`📊 Deleted ${data.deletedCount} empty session(s)`)
      console.log(`💬 Message: ${data.message}\n`)
    } else {
      console.error('❌ Error:', data.error)
      if (data.details) {
        console.error('📝 Details:', data.details)
      }
      process.exit(1)
    }
  } catch (error) {
    console.error('❌ Failed to cleanup sessions:', error.message)
    console.error('\n💡 Make sure your development server is running!')
    console.error('   Run: npm run dev\n')
    process.exit(1)
  }
}

// Run the cleanup
cleanupEmptySessions()

