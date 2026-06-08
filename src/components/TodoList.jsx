import { useSelector }
from 'react-redux';

import TodoItem
from './TodoItem';

function TodoList() {

    const {
        todos,
        loading,
    } = useSelector(
        state => state.todos
    );

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return (

        <ul className="todo-list">

            {todos.map(todo => (

                <TodoItem
                    key={todo.id}
                    todo={todo}
                />

            ))}

        </ul>
    );
}

export default TodoList;