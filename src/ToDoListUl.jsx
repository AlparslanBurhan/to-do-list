import './scss/ToDoListUl.scss';
import ToDoListLi from './ToDoListLi.jsx'

function ToDoListUl({ tasks, onRemoveItem, onToggleChecked }){
    return(
        <div>
            <ul className='TasksUl'>
                {tasks.map((task) => (
                  <ToDoListLi 
                    key={task.id} 
                    task={task} 
                    onRemoveItem={onRemoveItem} 
                    onToggleChecked={onToggleChecked}
                  />
                ))}
            </ul>
        </div>
    )
}

export default ToDoListUl;
