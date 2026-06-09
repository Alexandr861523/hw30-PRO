import {
    test,
    expect,
} from 'vitest';

import { render, screen }
from '@testing-library/react';

import userEvent
from '@testing-library/user-event';

import { Provider }
from 'react-redux';

import { store }
from '../redux/store';

import TodoForm
from '../components/TodoForm';

import TodoList
from '../components/TodoList';

test(
    'adds new todo item',
    async () => {

        render(

            <Provider store={store}>

                <TodoForm />

                <TodoList />

            </Provider>

        );

        const input =
            screen.getByLabelText(
                'todo-input'
            );

        await userEvent.type(
            input,
            'Learn React'
        );

        await userEvent.click(
            screen.getByText('Add')
        );

        expect(

            screen.getByText(
                'Learn React'
            )

        ).toBeInTheDocument();
    }
);