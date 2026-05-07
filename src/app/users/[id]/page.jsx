import { getUserById } from '@/app/lib/data'
import React from 'react'

const UserDetailsPage =async ({params}) => {
    const {id} = await params

    const singleUser = await getUserById(id)
    


  return (
    <div>
        <h1>User Details: {singleUser.name}</h1>
    </div>
  )
}

export default UserDetailsPage