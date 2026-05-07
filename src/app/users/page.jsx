import React from 'react'
import { getUsers } from '../lib/data';
import UserTables from '@/components/UserTables';
import { createUser, deleteUser } from '../lib/actions';
import AddUsersModal from '@/components/AddUsersModal';

const UserPage =async () => {

    const users = await getUsers();
 


  return (
    <div>
        <div className='flex justify-between mt-4 mr-6'>
          <h1>User List {users.length}</h1>
          <AddUsersModal createUser={createUser}/>
        </div>
      
        <UserTables  users={users} deleteUser={deleteUser}/>      
        
  
    </div>
  )
}

export default UserPage