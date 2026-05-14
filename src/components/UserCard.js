import React from 'react'

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-avatar"></div>
      <h2>{user.name}</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Username:</strong> @{user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
};

export default UserCard
