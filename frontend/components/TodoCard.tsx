'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, Pencil, Trash2, FileText, ExternalLink, Eye, Calendar, RotateCw } from 'lucide-react';
import { Todo } from '@/lib/api';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => Promise<void>;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => Promise<void>;
  onView: (todo: Todo) => void;
  getFileUrl: (filePath: string) => string;
}

export default function TodoCard({ todo, onToggle, onEdit, onDelete, onView, getFileUrl }: TodoCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const handleToggle = async () => {
    setIsToggling(true);
    try {
      await onToggle(todo.id, !todo.is_completed);
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setIsDeleting(true);
      try {
        await onDelete(todo.id);
      } catch {
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div
      className={`group bg-white border-1 border-gray-200 rounded-lg hover:border-gray-300 transition-all ${
        isDeleting ? 'opacity-50 pointer-events-none' : ''
      }`}
    >
      <div className="p-6">
        <div className="flex items-start gap-3 mb-3">
          <button
            onClick={handleToggle}
            disabled={isToggling}
            className="flex-shrink-0 mt-0.5 focus:outline-none"
          >
            {isToggling ? (
              <div className="relative">
                <div className="w-5 h-5 border-2 border-gray-200 rounded-full"></div>
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
              </div>
            ) : todo.is_completed ? (
              <CheckCircle2 className="w-5 h-5 text-green-600 transition-colors" />
            ) : (
              <Circle className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`text-base font-semibold ${
                todo.is_completed 
                  ? 'text-gray-500 line-through' 
                  : 'text-gray-900'
              }`}
            >
              {todo.title}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{todo.description}</p>
          </div>

          <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
            todo.priority === 'high' 
              ? 'bg-red-100 text-red-700'
              : todo.priority === 'medium'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
          }`}>
            {todo.priority}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {formatDateShort(todo.created_at)}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => onView(todo)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md"
              title="View details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => onEdit(todo)}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors hover:bg-blue-600/10 hover:rounded-md"
              title="Edit todo"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 text-gray-600 hover:text-red-600 transition-colors hover:bg-red-600/10 hover:rounded-md"
              title="Delete todo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


