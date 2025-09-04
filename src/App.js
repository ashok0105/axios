import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import User from './components/User';
import Posts from './components/Posts';
import Todo from './components/Todo';
import Database from './components/Database';

function App() {
  return (
    <>
  <h2>Users List</h2>
  <User/>
  <hr/>
  <h2>Posts List</h2>
  <Posts/>
  <hr/>
  <h2>Todos</h2>
  <Todo/>
  <hr/>
  <h2>Data</h2>
  <Database/>
  </>
  )
}

export default App;
