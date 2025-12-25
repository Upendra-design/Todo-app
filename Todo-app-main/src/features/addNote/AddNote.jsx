import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addNote } from '../board/boardSlice'
import { useNavigate } from 'react-router-dom'

function AddNote() {
  const navigate = useNavigate()
  const notes = useSelector(state => state.board)
  const dispatch = useDispatch()

  const [note, setNote] = useState({
    id: notes.length,
    title: '',
    desc: ''
  })

  const handleAdd = () => {
    dispatch(addNote({ note }))
    navigate('/Todo-app/')
  }

  return (
    <div className="note">
      <input
        placeholder="Enter Title"
        value={note.title}
        onChange={e => setNote({ ...note, title: e.target.value })}
      />
      <input
        placeholder="Enter Description"
        value={note.desc}
        onChange={e => setNote({ ...note, desc: e.target.value })}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default AddNote
