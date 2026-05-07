'use client'

import { AlertDialog, Button, Table } from '@heroui/react'
import Link from 'next/link'
import React from 'react'

const UserTables = ({ users,deleteUser }) => {

  const handleDelte = async (id)=>{
    await deleteUser(id)
  }
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <Table aria-label="User table" className="rounded-xl overflow-hidden">
        
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Team members"
            className="min-w-[600px]"
          >
            
            {/* Header */}
            <Table.Header className="bg-gray-100">
              <Table.Column isRowHeader className="text-gray-700 font-semibold">
                Name
              </Table.Column>
              <Table.Column className="text-gray-700 font-semibold">
                Role
              </Table.Column>
              <Table.Column className="text-gray-700 font-semibold">
                Created At
              </Table.Column>
              <Table.Column className="text-gray-700 font-semibold">
                Email
              </Table.Column>
              <Table.Column className="text-gray-700 font-semibold">
                Actions
              </Table.Column>
            </Table.Header>

            {/* Body */}
            <Table.Body>
              {
                users.map(user=>(
                    <Table.Row className="hover:bg-gray-50 transition" key={user._id}>
                
                <Table.Cell className="font-medium text-gray-800">
                  {user.name}
                </Table.Cell>

                <Table.Cell>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                    {user.role}
                  </span>
                </Table.Cell>

                <Table.Cell className="text-gray-500 text-sm">
                  {new Date(user.createdAt).toLocaleDateString()}
                </Table.Cell>

                <Table.Cell className="text-gray-600">
                  {user.email}
                </Table.Cell>

                <Table.Cell className="text-gray-600">
                  <Link href={`/users/${user._id}`}>
                  <Button variant='outline'>
                    Details
                  </Button>
                  </Link>
                  <Link href={`/users/${user._id}/edit`}>
                  <Button variant='outline'>
                    Edit
                  </Button>
                  </Link>

                  <AlertDialog>
      <Button variant="danger">Delete</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete user permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{user.name}</strong> and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={()=>handleDelte(user._id)}>
                Delete 
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
                </Table.Cell>

                

              </Table.Row>
                ))
              }
            </Table.Body>

          </Table.Content>
        </Table.ScrollContainer>

      </Table>
    </div>
  )
}

export default UserTables