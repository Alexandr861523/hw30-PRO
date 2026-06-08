import { useDispatch } from 'react-redux';


import {
    deleteTodo
} from '../redux/todoSlice';

function TodoItem({ todo }) {

    const dispatch = useDispatch();

    return (
        <li className="todo-item">

            <span>
                {todo.text}
            </span>

            <button
                onClick={() =>
                    dispatch(deleteTodo(todo.id))
                }
            >
                Delete
            </button>

        </li>
    );
}

export default TodoItem;