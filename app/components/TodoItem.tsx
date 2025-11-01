"use client";

import { Check, X } from 'lucide-react';
import { TodoId } from '@/types/todo';
import { useTheme } from '../context/ThemeContext';

interface TodoItemProps {
    todo: {
        _id: TodoId;
        text: string;
        completed: boolean;
    };
    onToggle: (id: TodoId) => void;
    onDelete: (id: TodoId) => void;
    draggableProps: any;
    dragHandleProps: any;
    itemContainerClass: string;
}

const TodoItem: React.FC<TodoItemProps> = ({
    todo,
    onToggle,
    onDelete,
    draggableProps,
    dragHandleProps,
    itemContainerClass
}) => {
    const { theme } = useTheme();

    const baseClasses = "flex items-center p-4 border-b transition-colors duration-300";

    // Extract border color from container class or use theme directly
    const borderClass = theme === 'light'
        ? 'border-gray-200'
        : 'border-[#393A4B]';

    const ringClasses = todo.completed
        ? 'bg-gradient-to-br from-purple-400 to-indigo-400 border-none'
        : theme === 'light'
            ? 'border border-gray-300 hover:border-indigo-400'
            : 'border border-[#393A4B] hover:border-indigo-400';

    const textClass = todo.completed
        ? theme === 'light'
            ? 'line-through text-gray-400'
            : 'line-through text-[#4D5067]'
        : '';

    const deleteButtonClass = theme === 'light'
        ? 'text-gray-400 hover:text-red-500'
        : 'text-[#4D5067] hover:text-red-500';

    return (
        <li
            className={`${baseClasses} ${itemContainerClass} ${borderClass} group`}
            {...draggableProps}
            {...dragHandleProps}
        >
            <button
                onClick={() => onToggle(todo._id)}
                className={`w-6 h-6 rounded-full flex items-center justify-center mr-4 flex-shrink-0 ${ringClasses}`}
                aria-label={`Mark todo as ${todo.completed ? 'incomplete' : 'complete'}`}
            >
                {todo.completed && <Check size={14} className="text-white" />}
            </button>

            <span className={`flex-grow text-lg transition-colors duration-300 ${textClass}`}>
                {todo.text}
            </span>

            <button
                onClick={() => onDelete(todo._id)}
                className={`ml-4 opacity-0 group-hover:opacity-100 transition-opacity p-1 ${deleteButtonClass}`}
                aria-label="Delete todo"
            >
                <X size={20} />
            </button>
        </li>
    );
};

export default TodoItem;