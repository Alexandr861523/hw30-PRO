import { useState } from 'react';

import { useDispatch } from 'react-redux';

import {
    addTodo
} from '../redux/todoSlice';

function TodoForm() {

    const [text, setText] = useState('');

    const dispatch = useDispatch();

    function handleAdd() {

        if (!text.trim()) {
            return;
        }

        dispatch(addTodo(text));

        setText('');
    }

    return (
        <div className="todo-form">

            <input
                type="text"
                value={text}
                placeholder="Enter todo..."
                onChange={(e) =>
                    setText(e.target.value)
                }
            />

            <button onClick={handleAdd}>
                Add
            </button>

        </div>
    );
}

export default TodoForm;