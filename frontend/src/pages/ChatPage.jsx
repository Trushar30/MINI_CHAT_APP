import React, { useState, useEffect, useRef } from 'react'
import { fetchMessages, sendMessage } from '../api'
import './ChatPage.css'

const ChatPage = ({ currentUser, onBack }) => {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    loadMessages()
    // Poll for new messages every 2 seconds
    const interval = setInterval(loadMessages, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadMessages = async () => {
    try {
      const data = await fetchMessages()
      setMessages(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch messages:', error)
      setLoading(false)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      await sendMessage(currentUser.name, newMessage)
      setNewMessage('')
      // Immediately reload messages after sending
      await loadMessages()
    } catch (error) {
      console.error('Failed to send message:', error)
    }
  }

  return (
    <div className="chat-container">
      <header className="chat-header">
        <div className="user-name">{currentUser.name}</div>
        <button className="back-button" onClick={onBack}>
          ←
        </button>
      </header>

      <div className="messages-container">
        {loading ? (
          <div className="loading">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="no-messages">No messages yet. Start the conversation!</div>
        ) : (
          messages.map((msg) => {
            const isCurrentUser = msg.user === currentUser.name
            return (
              <div
                key={msg.id}
                className={`message-wrapper ${isCurrentUser ? 'right' : 'left'}`}
              >
                <div className="message-bubble">
                  <div className="message-user">{msg.user}</div>
                  <div className="message-text">{msg.message}</div>
                  <div className="message-time">{msg.time}</div>
                </div>
              </div>
            )
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="message-input-container" onSubmit={handleSendMessage}>
        <input
          type="text"
          className="message-input"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" className="send-button">
          →
        </button>
      </form>
    </div>
  )
}

export default ChatPage