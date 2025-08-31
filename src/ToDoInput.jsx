import './scss/ToDoInput.scss';
import { useState } from "react";

function ToDoInput({ newtask }) {
  
    const [task,setTask] = useState('')

    const sendTask = () =>{
        if (task && task.trim() !== '') {
            newtask(task);
            setTask('');
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
        sendTask()
        }
    };

    return (
         <div className='InputDiv'>
          <input 
            className='TaskInput' 
            name='task' 
            type="text" 
            placeholder='Yapılacak işi girin' 
            onChange={(e) =>setTask(e.target.value)} 
            onKeyDown={handleKeyDown} 
            value={task} >
          </input> 
          <button className='TaskAdd' onClick={sendTask}>Ekle</button>
        </div>
    )
}


export default ToDoInput