// frontend/src/pages/UserManagementPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './UserManagementPage.css';

function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const { auth } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${auth.token}` } };
        const res = await axios.get('http://localhost:5000/api/admin/users', config);
        setUsers(res.data);
      } catch (error) {
        console.error('Error fetching users:', error);
        setMessage('Failed to fetch users.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [auth.token]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const config = { headers: { Authorization: `Bearer ${auth.token}` } };
      await axios.put(`http://localhost:5000/api/admin/users/${userId}/role`, { role: newRole }, config);
      setMessage('User role updated successfully!');
      // Refresh the user list
      const updatedUsers = users.map(user => 
        user.user_id === userId ? { ...user, role: newRole } : user
      );
      setUsers(updatedUsers);
    } catch (error) {
      console.error('Error updating role:', error);
      setMessage('Failed to update role.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        const config = { headers: { Authorization: `Bearer ${auth.token}` } };
        await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, config);
        setMessage('User deleted successfully!');
        // Remove user from the list
        setUsers(users.filter(user => user.user_id !== userId));
      } catch (error) {
        console.error('Error deleting user:', error);
        setMessage('Failed to delete user.');
      }
    }
  };

  if (loading) return <div>Loading users...</div>;

  return (
    <div className="user-management">
      <h1>User Management</h1>
      {message && <div className="feedback-message">{message}</div>}
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.user_id}>
              <td>{user.user_id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <select 
                  value={user.role} 
                  onChange={(e) => handleRoleChange(user.user_id, e.target.value)}
                  className="role-select"
                >
                  <option value="customer">Customer</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td>
                <button 
                  onClick={() => handleDeleteUser(user.user_id)} 
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManagementPage;