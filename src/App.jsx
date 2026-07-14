import TodoList from "./component/TodoList";
import './App.css'

function App() {
  const todos = [
    "Learn React","complete Assigment","Practice CSS","Submit Projects"
  ];
  return(
    <div className="app">
      <h1>Todo List App</h1>
      <TodoList todos={todos}/>
    </div>
  );
}
export default App;