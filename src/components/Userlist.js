import React from 'react';
import UserCard from './UserCard'; 

const Userlist = ({ users }) => {
  return (
    <div className='user-list-container'>
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default Userlist;