import React, { useState } from 'react'
import UserSelectionPage from './pages/UserSelectionPage'
import ChatPage from './pages/ChatPage'

const App = () => {
  const [selectedUser, setSelectedUser] = useState(null)

  const handleUserSelect = (user) => {
    setSelectedUser(user)
  }

  const handleBackToSelection = () => {
    setSelectedUser(null)
  }

  return (
    <>
      {!selectedUser ? (
        <UserSelectionPage onUserSelect={handleUserSelect} />
      ) : (
        <ChatPage
          currentUser={selectedUser}
          onBack={handleBackToSelection}
        />
      )}
    </>
  )
}

export default App