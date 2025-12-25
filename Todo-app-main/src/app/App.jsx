import { Route, Routes } from 'react-router-dom'
import Navbar from './navbar/Navbar'
import Board from '../features/board/Board'
import AddNote from '../features/addNote/AddNote'
import NoteDetails from '../features/noteDetails/NoteDetails'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/Todo-app/" element={<Board />} />
        <Route path="/Todo-app/add" element={<AddNote />} />
        <Route path="/Todo-app/:id" element={<NoteDetails />} />
      </Routes>
    </div>
  )
}

export default App
