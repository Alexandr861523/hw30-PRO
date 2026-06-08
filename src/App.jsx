import { useEffect } from 'react';

import { useDispatch }
from 'react-redux';

import {
    loadTodos
}
from './redux/todoSlice';

import './App.css';

import Header
from './components/Header';

import TodoForm
from './components/TodoForm';

import TodoList
from './components/TodoList';

import Footer
from './components/Footer';

function App() {

    const dispatch =
        useDispatch();

   
    useEffect(() => {
    dispatch(loadTodos());
}, [dispatch]);

    return (

        <div className="app">

            <Header />

            <TodoForm />

            <TodoList />

            <Footer />

        </div>
    );
}

export default App;