import React from 'react'
import { LuListTodo } from 'react-icons/lu'

function Navbar() {
  return (
    <div className="navbar">
      <div>
        <LuListTodo size="50px" color="orange" />
        <h1>ToDo App</h1>
      </div>
    </div>
  )
}

export default Navbar
