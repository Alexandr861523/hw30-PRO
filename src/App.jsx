import './App.css';

import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Footer from './components/Footer';

function App() {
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