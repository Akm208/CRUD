
import { useState, useEffect } from 'react'
import './App.css'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList';

const App=() => {

  // Agar localStorage mein invalid JSON string hogi, to JSON.parse error throw karega aur app crash ho sakta hai.
//   const [notes,setNotes]=useState(()=>{
//   const notes=JSON.parse(localStorage.getItem('notes'));
//   return notes || [];
// });

// With Error handling 
// const [notes, setNotes] = useState(() => {
//   try {
//     const storedNotes = localStorage.getItem("notes");
//     return storedNotes ? JSON.parse(storedNotes) : [];
//   } catch (error) {
//     console.error("Error parsing notes from localStorage", error);
//     return [];
//   }
// });
const [notes,setNotes]=useState(()=>{
  const notes=localStorage.getItem("notes");
  return notes?JSON.parse(notes):[];
});
useEffect(()=>{
localStorage.setItem("notes",JSON.stringify(notes))
},[notes])
const deleteNote=(id)=>{
  const confirmDelete=window.confirm("Are you sure you want to delete this note");
  if(confirmDelete){
    setNotes(notes.filter(note=>note.id!==id))
  } 
  
}
  return (
  
    <div className="max-w-lg mt-10 mx-auto p-6 bg-gray-100 rounded-lg shadow-lg">
       <h2 className="text-2xl font-bold mb-4 text-center">✍Notes App</h2>
       <NoteForm notes={notes} setNotes={setNotes} />
       <NoteList notes={notes} deleteNote={deleteNote} />
    </div>


  )
}

export default App

