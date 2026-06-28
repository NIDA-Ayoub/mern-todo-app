import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDone } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";

const App = () => {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const response = await axios.get("/api/todos");
      setTodos(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add Todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!newTodo.trim()) return;

    try {
      const response = await axios.post("/api/todos", {
        text: newTodo,
      });

      // Adjust depending on backend response shape
      const createdTodo = response.data.todo || response.data;

      setTodos([...todos, createdTodo]);
      setNewTodo("");
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // Start Editing
  const startEditing = (todo) => {
    setEditTodo(todo._id);
    setEditedText(todo.text);
  };

  // Update Todo
 const updateTodo = async (id) => {
  if (!editedText.trim()) return;

  try {
    const response = await axios.patch(`/api/todos/${id}`, {
      text: editedText,
      completed: true, // Automatically mark as completed
    });

    const updatedTodo = response.data.todo || response.data;

    setTodos(
      todos.map((todo) =>
        todo._id === id ? updatedTodo : todo
      )
    );

    setEditTodo(null);
    setEditedText("");
  } catch (error) {
    console.log(error);
  }
};

  // Toggle Complete
  const toggleComplete = async (todo) => {
    try {
      const response = await axios.patch(`/api/todos/${todo._id}`, {
        completed: !todo.completed,
      });

      const updatedTodo = response.data.todo || response.data;

      setTodos(
        todos.map((t) =>
          t._id === todo._id ? updatedTodo : t
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Task Manager
        </h1>

        {/* Add Todo */}
        <form
          onSubmit={addTodo}
          className="flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg"
        >
          <input
            className="flex-1 outline-none px-3 py-2"
            type="text"
            value={newTodo}
            placeholder="What's need to be done?"
            onChange={(e) => setNewTodo(e.target.value)}
          />

          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
            type="submit"
          >
            Add Task
          </button>
        </form>

        {/* Todos */}
        <div className="mt-6 flex flex-col gap-4">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500">
              No Tasks Available
            </p>
          ) : (
            todos.map((todo) => (
              <div key={todo._id}>
                {editTodo === todo._id ? (
                  <div className="flex gap-3 items-center">
                    <input
                      className="flex-1 border rounded-lg p-3 outline-none"
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                    />

                    <button
                      onClick={() => updateTodo(todo._id)}
                      className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg"
                    >
                      <MdOutlineDone />
                    </button>

                    <button
                      onClick={() => {
                        setEditTodo(null);
                        setEditedText("");
                      }}
                      className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-lg"
                    >
                      <IoClose />
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleComplete(todo)}
                        className={`h-6 w-6 rounded-full border flex items-center justify-center ${
                          todo.completed
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-400"
                        }`}
                      >
                        {todo.completed && <MdOutlineDone />}
                      </button>

                      <span
                        className={`text-lg ${
                          todo.completed
                            ? "line-through text-gray-400"
                            : "text-gray-700"
                        }`}
                      >
                        {todo.text}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(todo)}
                        className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg"
                      >
                        <MdModeEditOutline />
                      </button>

                      <button
                        onClick={() => deleteTodo(todo._id)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded-lg"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
