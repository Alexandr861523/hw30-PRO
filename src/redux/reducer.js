import {
    ADD_TODO,
    DELETE_TODO,
    CLEAR_TODOS,
} from './actions';

const initialState = {
    todos: [],
};

export default function reducer(
    state = initialState,
    action
) {

    switch (action.type) {

        case ADD_TODO:
            return {
                ...state,
                todos: [
                    ...state.todos,
                    {
                        id: Date.now(),
                        text: action.payload,
                    },
                ],
            };

        case DELETE_TODO:
            return {
                ...state,
                todos: state.todos.filter(
                    todo => todo.id !== action.payload
                ),
            };

        case CLEAR_TODOS:
            return {
                ...state,
                todos: [],
            };

        default:
            return state;
    }
}