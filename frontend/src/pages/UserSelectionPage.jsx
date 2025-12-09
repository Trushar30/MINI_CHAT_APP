import React, { useState, useEffect } from 'react'
import { fetchUsers } from '../api'
import './UserSelectionPage.css'

const UserSelectionPage = ({ onUserSelect }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      const data = await fetchUsers()
      setUsers(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch users:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading users...</div>
  }

  return (
    <div className="user-selection-container">
      <h1 className="selection-title">SELECT USER</h1>
      <div className="users-grid">
        {users.map((user) => (
          <button
            key={user.id}
            className="user-button"
            onClick={() => onUserSelect(user)}
          >
            {user.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default UserSelectionPage