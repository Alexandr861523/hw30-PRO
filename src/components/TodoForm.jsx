import { useState } from 'react';

import { useDispatch } from 'react-redux';

import { addTodo } from '../redux/todoSlice';

function TodoForm() {

    const [text, setText] = useState('');
    const [error, setError] = useState('');

    const dispatch = useDispatch();

    function handleAdd() {

        if (!text.trim()) {

            setError(
                'Todo cannot be empty'
            );

            return;
        }

        dispatch(addTodo(text));

        setError('');

        setText('');
    }

    return (
        <div className="todo-form">

            <input
                aria-label="todo-input"
                type="text"
                value={text}
                placeholder="Enter todo..."
                onChange={(e) =>
                    setText(e.target.value)
                }
            />

            <button
                onClick={handleAdd}
            >
                Add
            </button>

            {error && (
                <p>
                    {error}
                </p>
            )}

        </div>
    );
}

export default TodoForm;