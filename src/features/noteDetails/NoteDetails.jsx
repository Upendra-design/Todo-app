import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { deleteNote } from '../board/boardSlice'

function NoteDetails() {
  const { id } = useParams()
  const notes = useSelector(state => state.board)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleDelete = () => {
    dispatch(deleteNote(notes[id].id))
    navigate('/Todo-app/')
  }

  return (
    <div className="note">
      <h3>Title:</h3>
      <div>{notes[id]?.title}</div>
      <h3>Description:</h3>
      <div>{notes[id]?.desc}</div>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default NoteDetails
