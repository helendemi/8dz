import React, {useState} from 'react';
import Modal from 'react-modal';
import './components.css';


function TodoApp() {
  // Используем хук useState для создания состояния
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState('');

  // Функция для добавления новой задачи в список
  const addTask = () => {
    if (inputText.trim() !== '') {
      setTasks([...tasks, { text: inputText, completed: false }]);
      setInputText(''); 
    }
  };

  // Функция для отметки задачи как выполненной
  const toggleTask = (index) => {
  const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Функция для удаления задачи
  const deleteTask = (index) => {
  const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Функция открытия модального окна

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const openModal = () => {
    setModalIsOpen(true);
  };

  // Функция закрытия модального окна
  const closeModal = () => {
    setModalIsOpen(false);
  };

  // Функция очистки инпута
  const onInput = (e) => setInputText(e.target.value);
  const onCancel = () => {
    setInputText("");
  };
  
       
  return (
    <div>
      <button onClick={openModal} className='openbtn'>Добавьте Вашу задачу в список</button>
        <Modal isOpen={modalIsOpen} onRequestClose={closeModal}>
        <h1 className='title'>Список задач</h1>
        <div className='intask'>
          <input onInput={onInput}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Введите название задачи..." />
        </div>
        <div>
          <button onClick={addTask} className='addbtn'>Добавить</button>
        </div>
        <div>
          <button type="button" onClick={onCancel} className='cancelbtn'>Отмена</button>
        </div>
        <div>
          <button onClick={closeModal} className='closebtn'>Закрыть</button>
        </div>
       
        </Modal>
    <div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span
              style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
              onClick={() => toggleTask(index)}
            >
              {task.text}
            </span>
            <button onClick={() => deleteTask(index)} className='deletebtn'>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}

  
export default TodoApp;
