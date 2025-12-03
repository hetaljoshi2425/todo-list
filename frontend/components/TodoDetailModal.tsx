'use client';

import { CheckCircle2, Circle, Calendar, Clock, FileText, ExternalLink, X, Flame, Zap, Leaf } from 'lucide-react';
import { Todo } from '@/lib/api';
import Modal from './Modal';

interface TodoDetailModalProps {
  todo: Todo;
  onClose: () => void;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export default function TodoDetailModal({ todo, onClose }: TodoDetailModalProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileUrl = (filePath: string) => {
    return `${API_BASE_URL}/storage/${filePath}`;
  };

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          icon: Flame,
          gradient: 'bg-red-600/20',
          bgGradient: 'bg-red-50/20',
          textColor: 'text-red-700',
          label: 'High Priority',
          border: 'border-red-600'
        };
      case 'medium':
        return {
          icon: Zap,
          gradient: 'bg-yellow-500/20',
          bgGradient: 'bg-yellow-50/20',
          textColor: 'text-yellow-700',
          label: 'Medium Priority',
          border: 'border-yellow-600'
        };
      default:
        return {
          icon: Leaf,
          gradient: 'bg-green-600/20',
          bgGradient: 'bg-green-50/20',
          textColor: 'text-green-700',
          label: 'Low Priority',
          border: 'border-green-600'
        };
    }
  };

  const priorityConfig = getPriorityConfig(todo.priority);

  return (

      <Modal
        isOpen={true}
        onClose={onClose}
        title="Task Details"
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {todo.is_completed ? (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 border-1 border-green-600 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="font-bold text-sm text-green-700">Completed</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 bg-yellow-100 border-1 border-yellow-600 rounded-lg">
                <Circle className="w-5 h-5 text-yellow-600" />
                <span className="font-bold text-sm text-yellow-700">In Progress</span>
              </div>
            )}

            <div className={`flex items-center gap-2 px-4 py-2 ${priorityConfig.bgGradient} border-1 ${priorityConfig.gradient} ${priorityConfig.border} rounded-lg`}>
              <priorityConfig.icon className={`w-5 h-5 ${priorityConfig.textColor}`} />
              <span className={`font-bold text-sm ${priorityConfig.textColor}`}>{priorityConfig.label}</span>
            </div>
          </div>

          <div>
            <h3 className={`text-2xl sm:text-3xl font-black leading-tight ${
              todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'
            }`}>
              {todo.title}
            </h3>
          </div>

          {todo.description && (
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">
                Description
              </label>
              <div className="p-4 rounded-lg bg-gray-50 border-1 border-gray-200">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {todo.description}
                </p>
              </div>
            </div>
          )}

          {todo.file_path && (
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-3">
                Attached File
              </label>
              <a
                href={getFileUrl(todo.file_path)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors border-1 border-blue-600"
              >
                <FileText className="w-5 h-5" />
                <span>View PDF Document</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 border-1 border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-gray-600" />
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  Created
                </label>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {formatDate(todo.created_at)}
              </p>
            </div>

            {todo.created_at !== todo.updated_at && (
              <div className="p-4 bg-gray-50 border-1 border-gray-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    Last Updated
                  </label>
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  {formatDate(todo.updated_at)}
                </p>
              </div>
            )}
          </div>
        </div>
      </Modal>

  );
}


