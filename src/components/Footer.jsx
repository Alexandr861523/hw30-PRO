import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

import { clearTodos } from '../redux/actions';

function Footer() {

    const dispatch = useDispatch();

    const todos = useSelector(
        state => state.todos
    );

    return (
        <footer className="footer">

            <p>
                Total Todos: {todos.length}
            </p>

            <button
                onClick={() =>
                    dispatch(clearTodos())
                }
            >
                Clear All
            </button>

        </footer>
    );
}

export default Footer;