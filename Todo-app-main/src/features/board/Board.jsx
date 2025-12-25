import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Card from '../components/card/Card'
import AddCard from '../components/addCard/AddCard'

function Board() {
  const notes = useSelector(state => state.board)
  const navigate = useNavigate()

  return (
    <div className="board">
      {notes.map((note, idx) =>
        note.id !== 0 ? (
          <div key={note.id} onClick={() => navigate(`/Todo-app/${idx}`)}>
            <Card title={note.title} description={note.desc} />
          </div>
        ) : (
          <div key={note.id} onClick={() => navigate('/Todo-app/add')}>
            <AddCard />
          </div>
        )
      )}
    </div>
  )
}

export default Board
