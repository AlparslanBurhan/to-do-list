import './scss/ToDoListLi.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function ToDoListLi({ task, onRemoveItem, onToggleChecked }) {
  const { id, text, checked } = task;

  const handleChange = () => {
    onToggleChecked(id);
  };

  return(
    <li className='TaskLi'>
      <label className="checkbox-wrapper">
      <input 
        className='TaskCheckbox'
        type='checkbox' 
        checked={checked}
        onChange={handleChange}
      />
      <span className="custom-checkbox"/>
      </label>
      <p className={checked ? 'TaskChecked' : 'TaskUnchecked'}>
        {text}
      </p>
      <button className='DeleteButton' onClick={() => onRemoveItem(id)}>
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </li>   
  )
}

export default ToDoListLi;
