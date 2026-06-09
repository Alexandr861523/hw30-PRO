import {
    describe,
    test,
    expect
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

describe(
    'Todo Form Tests',
    () => {

        test(
            'allows typing letters',
            async () => {

                render(

                    <Provider store={store}>
                        <TodoForm />
                    </Provider>

                );

                const input =
                    screen.getByLabelText(
                        'todo-input'
                    );

                await userEvent.type(
                    input,
                    'Hello'
                );

                expect(
                    input
                ).toHaveValue(
                    'Hello'
                );
            }
        );

        test(
            'allows typing numbers',
            async () => {

                render(

                    <Provider store={store}>
                        <TodoForm />
                    </Provider>

                );

                const input =
                    screen.getByLabelText(
                        'todo-input'
                    );

                await userEvent.type(
                    input,
                    '12345'
                );

                expect(
                    input
                ).toHaveValue(
                    '12345'
                );
            }
        );

        test(
            'shows error when input is empty',
            async () => {

                render(

                    <Provider store={store}>
                        <TodoForm />
                    </Provider>

                );

                const button =
                    screen.getByText(
                        'Add'
                    );

                await userEvent.click(
                    button
                );

                expect(

                    screen.getByText(
                        'Todo cannot be empty'
                    )

                ).toBeInTheDocument();
            }
        );
    }
);