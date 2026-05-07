import { updateUser } from '@/app/lib/actions'
import { getUserById } from '@/app/lib/data'
import { Button, Input, Label, TextField } from '@heroui/react'
import React from 'react'

const UserEditPage =async ({params}) => {
    const {id}  = await params

    const user = await getUserById(id)
    
    const updateUserWrapper = async (formData)=>{
        'use server'
        return updateUser(id, formData)
    }
  return (
    <div>
        <h1 className=' w-full h-full flex items-center justify-center underline text-4xl mt-4'>Edit Users</h1>
        <div className='w-1/2 mx-auto mt-6 shadow'>
             <form action={updateUserWrapper}  className="flex flex-col gap-4">
                              <TextField defaultValue={user?.name} className="w-full" name="name" type="text">
                                <Label>Name</Label>
                                <Input placeholder="Enter your name" />
                              </TextField>
                              <TextField defaultValue={user?.email}  className="w-full" name="email" type="email">
                                <Label>Email</Label>
                                <Input placeholder="Enter your email" />
                              </TextField>
                              <TextField defaultValue={user?.role}  className="w-full" name="role" type="role">
                                <Label>Role</Label>
                                <Input placeholder="Enter user role" />
                              </TextField>
            
                          
                        <div className='flex gap-5'>
                              <Button slot="close" variant="secondary">
                            Cancel
                          </Button>
                          <Button type='submit' slot="close">Update User</Button>
                        </div>
                     
                             
                            </form>
        </div>
    </div>
  )
}

export default UserEditPage