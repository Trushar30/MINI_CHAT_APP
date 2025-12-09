import axios from 'axios';

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:5001';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Fetch all users from the backend
export const fetchUsers = async () => {
    try {
        const response = await api.get('/users');
        return response.data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

// Fetch all messages from the backend
export const fetchMessages = async () => {
    try {
        const response = await api.get('/messages');
        return response.data;
    } catch (error) {
        console.error('Error fetching messages:', error);
        throw error;
    }
};

// Send a new message to the backend
export const sendMessage = async (user, message) => {
    try {
        const response = await api.post('/messages', {
            user,
            message,
        });
        return response.data;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};
