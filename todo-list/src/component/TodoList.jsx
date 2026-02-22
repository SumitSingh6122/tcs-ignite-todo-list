import React, { useState } from "react";
import { MdEdit, MdDelete } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa";
import { toast } from "react-toastify";

const TodoList = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [suggestion, setSuggestion] = useState(false);
  const [showStatus,setStatus]=useState(false);
  const [taskcompletion,setTastCompletion]=useState(false);

  const suggestions = [
    "Java tutor Assignment",
    "Algonix task",
    "SQL tutor assignment",
  ];

  
  const addTodo = () => {
    if (!task.trim()) {
         toast.warning("Please enter a task");
         return;
    }


    if (editId) {
      console.log(taskcompletion);
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: task , completed: taskcompletion } : todo
        )
      );
      setEditId(null);
       toast.success("Task Updated");
       setStatus(false);
    } else {
      const newTodo = {
        id: Date.now(),
        text: task,
        completed: false,
      };
      setTodos([...todos, newTodo]);
    
    toast.success("Task Addeed");
    }
    setTask("");
  };


  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    toast.error("Task Deleted")
    setEditId(null);
  };


  

  const editTodo = (todo) => {
    setStatus(true);
    setTask(todo.text);
    setEditId(todo.id);
     setTastCompletion(todo.completed); 
  };

  return (
    <div className="min-h-screen text-white bg-linear-to-br from-blue-200 via-purple-400 to-gray-800 flex items-center justify-center p-4">
      <div className="bg-gray-600 shadow-2xl rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          ✨ Ignite Todo List
        </h1>

      
        <div className="flex gap-2 mb-5">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 px-4 py-2 border-2 border-purple-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            onClick={addTodo}
            className={`px-4 py-2 rounded-xl text-white transition ${
              editId
                ? "bg-green-500 hover:bg-green-600"
                : "bg-purple-500 hover:bg-purple-600"
            }`}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {showStatus &&
       <div className="flex items-center justify-between  rounded-xl ">
  
  <h2 className="text-sm  font-semibold p-3 text-white">
    Set Status :
  </h2>

  <select
     value={taskcompletion.toString()}
  onChange={(e) => setTastCompletion(e.target.value === "true")}
    className="ml-4 text-sm font-medium rounded-lg  border-none       
               cursor-pointer transition-all duration-200"
  >
    <option value="true" className="text-green-400">Completed</option>
    <option value="false" className="text-orange-400"> Pending</option>
  </select>

</div> }

        <div className="mb-5"  >
          <h2 className="text-sm font-semibold flex justify-between items-center text-white mb-2" onClick={() => setSuggestion(!suggestion)}>
            Suggestions:
            <FaAngleDown

              className={`cursor-pointer transition-transform duration-300 ${
                suggestion ? "rotate-180 text-green-600" : ""
              }`}
             
            />
          </h2>

          {suggestion && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setTask(item)}
                  className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm hover:bg-blue-200"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

     
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`flex  bg-white justify-between items-center  px-4 py-2 rounded-xl shadow-sm transition-all duration-300 `}
            >
              <span
               
                className={`cursor-pointer flex-1 font-medium transition-all duration-300 ${
                  todo.completed
                    ? " text-green-600"
                    : "text-gray-700"
                }`}
              >
                {todo.text}
              </span>

              {todo.completed && (
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full mr-2">
                  Completed
                </span>
              )}

              <div className="flex gap-2 ml-2">
                <button onClick={() => editTodo(todo)}>
                  <MdEdit className="text-xl text-blue-500 hover:text-blue-700" />
                </button>
                <button onClick={() => deleteTodo(todo.id)}>
                  <MdDelete className="text-xl text-red-500 hover:text-red-700" />
                </button>
            
              </div>
                
            </li>
             
          ))}
        </ul>
        

        {todos.length === 0 && (
          <p className="text-center text-white mt-4">
            No tasks yet. Add one! 🚀
          </p>
        )}
      </div>
    </div>
  );
};

export default TodoList;