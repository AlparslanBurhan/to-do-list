import './scss/App.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck } from '@fortawesome/free-solid-svg-icons';
import ToDoInput from './ToDoInput';
import ToDoListUl from './ToDoListUl';
import { useState, useEffect } from 'react';
import Saat from './clock';

function App() {
  const [tasks, setTasks] = useState([]);
  const [DarkMode,SetDarkMode] = useState(false)

  //return ile en son localstorage kullan genel yapıyı state ile yönet
  useEffect(() => {
    const Theme = localStorage.getItem('Theme')
    if(Theme){
      // if(Theme === 'dark')
      //   SetDarkMode(true)
      // else
      //   SetDarkMode(false)

      SetDarkMode(Theme === 'dark')
    }
  },[])

  const ThemeClick=()=>{
    // if(DarkMode === false)
    //   SetDarkMode(true)
    // else
    //   SetDarkMode(false)

    SetDarkMode(!DarkMode)
  }
//düzenlenmeli
  useEffect(() => {
    const StoredTasks=[];

    for(let i = 0; i<localStorage.length; i++){
      const key = localStorage.key(i);
      if(key !== String){
        const task = localStorage.getItem(key);
        if(task)
          StoredTasks.push(JSON.parse(task));
      }
    }
    setTasks(StoredTasks)
  },[])

  const handleTasks = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      checked: false,
    };
    localStorage.setItem(newTask.id,JSON.stringify(newTask));
    setTasks([...tasks, newTask]);
  };


  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    localStorage.removeItem(id)
  };

  const toggleChecked = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, checked: !task.checked } : task
    );
    setTasks(updatedTasks);

    updatedTasks.forEach(task => {
      localStorage.setItem(task.id, JSON.stringify(task));
    });
  };


  return (
    <div className='FullPage'>
      <div className='Switch'>
        <label className="switch">
          <input type="checkbox" id="toggleSwitch" onClick={ThemeClick}/>
          <span className="slider"></span>
        </label>
      </div>  
      <div className={DarkMode ? 'DarkMainDiv' : 'MainDiv'}> 
        <h1 className='Title'> To-Do List <FontAwesomeIcon icon={faListCheck}/> <Saat/> </h1> 
        <ToDoInput newtask={handleTasks} />
        <div className='TaskList'>
          <ToDoListUl tasks={tasks} onRemoveItem={removeTask} onToggleChecked={toggleChecked} />
        </div>
      </div>
    </div>
  );
}

export default App;
