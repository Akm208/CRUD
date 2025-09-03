import { useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextAreaInput from "./inputs/TextAreaInput";

const NoteForm = ({notes,setNotes}) => {
    const [formData,setFormData]=useState({
        title:'',
        priority:'High',
        category:'Work',
        description:''
    });
     const [isFormVisible,setIsFormVisible]=useState(false);
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
       if(!formData.title || !formData.description) return;
const newNote={id:Date.now(), ...formData}
       setNotes([newNote, ...notes ]);
       setFormData({
           title: '',
           priority: 'High',
           category: 'Work',
           description: ''
       });
    }
    return ( 
        <>
        <button onClick={() => setIsFormVisible(!isFormVisible)} className='w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 transition mb-4'>
    {isFormVisible ? "Hide Form X" : "Add New Note +"}
  </button>
  {isFormVisible && (
    <form onSubmit={handleSubmit} className="mb-6">
      <TextInput
        label="Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <SelectInput
        label="Priority"
        name="priority"
        value={formData.priority}
        onChange={handleChange}
        options={[
            {value:'High', label:'High'},
            {value:'Medium', label:'Medium'},
            {value:'Low', label:'Low'}
        ]}
      />
      <SelectInput
        label="Category"
        name="category"
        value={formData.category}
        onChange={handleChange}
        options={[
            {value:'Work', label:'Work'},
            {value:'Personal', label:'Personal'},
            {value:'Ideas', label:'Ideas'}
        ]}
      />
      <TextAreaInput
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      {/* <div className="mb-4">
    <label htmlFor="title" className="block font-semibold mb-2">
          Title
        </label>
        <input
          name={title}
          type="text"
          id="title"
          className="border border-gray-300 p-2 rounded w-full"
          value={formData.title}
          onChange={handleChange}
        />
      </div> */}
      {/* <div className="mb-4">
    <label htmlFor="priority" className="block font-semibold mb-2">
          Priority
        </label>
        <select
        name="priority"
          id="priority" 
          className="border border-gray-300 p-2 rounded w-full"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div> */}
      {/* <div className="mb-4">
    <label htmlFor="category" className="block font-semibold mb-2">
          Category
        </label>
        <select
          name="category"
          id="category"
          className="border border-gray-300 p-2 rounded w-full"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Ideas">Ideas</option>
        </select>
      </div> */}
      {/* <div className="mb-4">
    <label htmlFor="description" className="block font-semibold mb-2">
          Description
        </label>
        <textarea
          name='description'
          id="description"
          type='text'
          className="border border-gray-300 p-2 rounded w-full"
          value={formData.description}
          onChange={handleChange}
        ></textarea>
        
      </div> */}
      <button className='w-full bg-purple-500 text-white py-2 rounded-lg cursor:pointer hover:bg-purple-600'>Add Note</button>
    </form>
    )}
    </>
  );
}
 
export default NoteForm;