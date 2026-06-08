import {
    createSlice,
    createAsyncThunk,
} from '@reduxjs/toolkit';


export const loadTodos =
    createAsyncThunk(
        'todos/loadTodos',

        async () => {

            return [
                {
                    id: 1,
                    text: 'Learn Redux Toolkit',
                },
                {
                    id: 2,
                    text: 'Learn Thunk',
                },
            ];
        }
    );

const todoSlice = createSlice({

    name: 'todos',

    initialState: {
        todos: [],
        loading: false,
    },

    reducers: {

        addTodo(state, action) {

            state.todos.push({
                id: Date.now(),
                text: action.payload,
            });
        },

        deleteTodo(state, action) {

            state.todos =
                state.todos.filter(
                    todo =>
                        todo.id !== action.payload
                );
        },

        clearTodos(state) {

            state.todos = [];
        },
    },

    extraReducers: builder => {

        builder

            .addCase(
                loadTodos.pending,

                state => {
                    state.loading = true;
                }
            )

            .addCase(
                loadTodos.fulfilled,

                (state, action) => {

                    state.loading = false;

                    state.todos =
                        action.payload;
                }
            );
    },
});

export const {
    addTodo,
    deleteTodo,
    clearTodos,
} = todoSlice.actions;

export default todoSlice.reducer;