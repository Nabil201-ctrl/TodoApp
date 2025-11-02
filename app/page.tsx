"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import Header from "./components/Header";
import TodoItem from "./components/TodoItem";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Filter, TodoId } from "@/types/todo";
import { useTheme } from "./context/ThemeContext";

export default function Home() {
  const [newTodoText, setNewTodoText] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const { theme } = useTheme();

  const todos = useQuery(api.todos.list as any) || [];
  const addTodo = useMutation(api.todos.create as any);
  const toggleTodo = useMutation(api.todos.toggle as any);
  const deleteTodo = useMutation(api.todos.remove as any);
  const clearCompleted = useMutation(api.todos.clearCompleted as any);

  const filteredTodos = todos.filter((todo: any) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((todo: any) => !todo.completed).length;

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim() === "") return;
    try {
      await addTodo({ text: newTodoText.trim() });
      setNewTodoText("");
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  const handleToggle = async (id: TodoId) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  };

  const handleDelete = async (id: TodoId) => {
    try {
      await deleteTodo({ id });
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  const handleClearCompleted = async () => {
    try {
      await clearCompleted();
    } catch (error) {
      console.error("Failed to clear completed todos:", error);
    }
  };

  const mainBackgroundClass = theme === 'light'
    ? 'min-h-screen bg-gray-100'
    : 'min-h-screen bg-[#171823]';

  const containerClass = theme === 'light'
    ? 'bg-white text-gray-700'
    : 'bg-[#25273D] text-white';

  const inputClass = theme === 'light'
    ? 'bg-transparent text-gray-700 placeholder-gray-400'
    : 'bg-transparent text-white placeholder-[#4D5067]';

  const borderClass = theme === 'light'
    ? 'border-gray-300'
    : 'border-[#393A4B]';

  const textMutedClass = theme === 'light'
    ? 'text-gray-400'
    : 'text-[#5B5E7E]';

  const dividerClass = theme === 'light'
    ? 'divide-gray-200'
    : 'divide-[#393A4B]';

  const filterButtonClass = (f: Filter) => {
    const baseClass = "font-bold transition-colors";
    if (filter === f) {
      return `${baseClass} text-indigo-500`;
    }
    return theme === 'light'
      ? `${baseClass} text-gray-500 hover:text-gray-800`
      : `${baseClass} text-[#5B5E7E] hover:text-white`;
  };

  const clearButtonClass = theme === 'light'
    ? "hover:text-gray-700 transition-colors"
    : "hover:text-white transition-colors";

  return (
    <main className={`${mainBackgroundClass} transition-colors duration-500`}>
      <div className="relative">
        <Header />
                <div className="absolute w-full top-40 left-0 flex justify-center px-6 md:px-0">
                  <div className="w-full max-w-xl">
        
                    <form
                      onSubmit={handleAddTodo}
                      className={`rounded-md shadow-xl mb-6 transition-colors duration-500 ${containerClass}`}
                    >
                      <div className="flex items-center p-4">
                        <div className={`w-6 h-6 rounded-full border mr-4 flex-shrink-0 flex items-center justify-center ${borderClass}`}>
                          <Plus size={16} className={textMutedClass} />
                        </div>
                        <input
                          type="text"
                          placeholder="Create a new todo..."
                          value={newTodoText}
                          onChange={(e) => setNewTodoText(e.target.value)}
                          className={`flex-grow text-lg focus:outline-none ${inputClass}`}
                        />
                      </div>
                    </form>
        
                    <div className={`rounded-md shadow-xl transition-colors duration-500 ${containerClass}`}>
                      <ul className={`divide-y ${dividerClass}`}>
                        {filteredTodos.map((todo: any) => (
                          <TodoItem
                            key={todo._id}
                            todo={todo}
                            onToggle={handleToggle}
                            onDelete={handleDelete}
                            draggableProps={{}}
                            dragHandleProps={{}}
                            itemContainerClass={containerClass}
                          />
                        ))}
                      </ul>
        
                      <div className={`p-4 flex justify-between items-center text-sm transition-colors duration-500 ${textMutedClass}`}>
                        <span>{itemsLeft} items left</span>
        
                        <div className="hidden md:flex space-x-4">
                          {(["All", "Active", "Completed"] as Filter[]).map((f) => (
                            <button
                              key={f}
                              onClick={() => setFilter(f)}
                              className={filterButtonClass(f)}
                            >
                              {f}
                            </button>
                          ))}
                        </div>
        
                        <button
                          onClick={handleClearCompleted}
                          className={clearButtonClass}
                        >
                          Clear Completed
                        </button>
                      </div>
                    </div>
        
                    <div className={`md:hidden mt-4 rounded-md shadow-xl transition-colors duration-500 p-4 flex justify-center space-x-4 ${containerClass}`}>
                      {(["All", "Active", "Completed"] as Filter[]).map((f) => (
                        <button
                          key={f}
                          onClick={() => setFilter(f)}
                          className={filterButtonClass(f)}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
        
                    <p className={`text-center mt-12 text-sm transition-colors duration-500 ${textMutedClass}`}>
                      Drag and drop to reorder list
                    </p>
                  </div>
                </div>
              </div>
            </main>
          );
        }
        