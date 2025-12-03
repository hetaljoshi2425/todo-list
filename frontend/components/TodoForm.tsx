'use client';

import { useState, useRef } from 'react';
import { Plus, FileText, X, Pencil } from 'lucide-react';

interface TodoFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  initialData?: {
    title: string;
    description: string;
    is_completed: boolean;
    priority?: 'low' | 'medium' | 'high';
  };
  submitButtonText?: string;
  isLoading?: boolean;
}

export default function TodoForm({ 
  onSubmit, 
  initialData,
  submitButtonText = 'Add Todo',
  isLoading = false 
}: TodoFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [isCompleted, setIsCompleted] = useState(initialData?.is_completed || false);
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(initialData?.priority || 'medium');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setErrors({ ...errors, file: 'Only PDF files are allowed' });
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrors({ ...errors, file: 'File size must be less than 10MB' });
        return;
      }
      setSelectedFile(file);
      setErrors({ ...errors, file: '' });
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('is_completed', isCompleted ? '1' : '0');
    formData.append('priority', priority);
    
    if (selectedFile) {
      formData.append('file', selectedFile);
    }

    try {
      await onSubmit(formData);
      if (!initialData) {
        setTitle('');
        setDescription('');
        setIsCompleted(false);
        setPriority('medium');
        setSelectedFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { errors?: Record<string, string[]> } } };
      if (err.response?.data?.errors) {
        const apiErrors: Record<string, string> = {};
        Object.keys(err.response.data.errors).forEach(key => {
          const messages = err.response?.data?.errors?.[key];
          if (messages && messages.length > 0) {
            apiErrors[key] = messages[0];
          }
        });
        setErrors(apiErrors);
      } else {
        setErrors({ general: 'An error occurred. Please try again.' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.general && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {errors.general}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full px-3 py-2 border-1 rounded-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 font-medium placeholder:text-gray-400 ${
            errors.title ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'
          }`}
          placeholder="What needs to be done?"
          disabled={isLoading}
        />
        {errors.title && (
          <p className="mt-2 text-sm text-red-600 font-medium">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className={`w-full px-3 py-2 border-1 rounded-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none font-medium placeholder:text-gray-400 ${
            errors.description ? 'border-red-500 bg-red-50/50' : 'border-gray-300 hover:border-blue-300'
          }`}
          placeholder="Add more details... (optional)"
          disabled={isLoading}
        />
        {errors.description && (
          <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
          Priority
        </label>
        <div className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setPriority('low')}
            disabled={isLoading}
            className={`px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${
              priority === 'low'
                ? 'bg-green-600/60 text-white border-1 border-green-600'
                : 'bg-gray-100 text-gray-700 hover:bg-green-50 border-1 border-gray-200'
            }`}
          >
            Low
          </button>
          <button
            type="button"
            onClick={() => setPriority('medium')}
            disabled={isLoading}
            className={`px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${
              priority === 'medium'
                ? 'bg-yellow-600/60 text-white border-1 border-yellow-600'
                : 'bg-gray-100 text-gray-700 hover:bg-yellow-50 border-1 border-gray-200'
            }`}
          >
            Medium
          </button>
          <button
            type="button"
            onClick={() => setPriority('high')}
            disabled={isLoading}
            className={`px-3 py-2 rounded-lg font-bold transition-all duration-300 text-sm ${
              priority === 'high'
                ? 'bg-red-600/60 text-white border-1 border-red-600'
                : 'bg-gray-100 text-gray-700 hover:bg-red-50 border-1 border-gray-200'
            }`}
          >
            High
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
          Attach PDF File (Optional)
        </label>
        <div className="flex items-center gap-3">
          <label className="flex-1 cursor-pointer group/upload">
            <div className={`flex items-center justify-center px-4 py-3 border-2 border-dashed rounded-lg transition-all duration-300 ${
              errors.file 
                ? 'border-red-500 bg-red-50' 
                : 'border-blue-300 hover:border-blue-500 hover:bg-blue-50/50 group-hover/upload:scale-[1.02]'
            }`}>
              <FileText className={`w-5 h-5 mr-2 transition-colors ${selectedFile ? 'text-blue-600' : 'text-gray-400 group-hover/upload:text-blue-500'}`} />
              <span className="text-sm font-medium text-gray-600 group-hover/upload:text-blue-700 transition-colors">
                {selectedFile ? selectedFile.name : 'Choose PDF (max 10MB)'}
              </span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              disabled={isLoading}
            />
          </label>
          {selectedFile && (
            <button
              type="button"
              onClick={removeFile}
              className="p-3 bg-blue-600"
              disabled={isLoading}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        {errors.file && (
          <p className="mt-2 text-sm text-red-600 font-medium">{errors.file}</p>
        )}
      </div>

      {initialData && (
        <div className="flex items-center">
          <input
            type="checkbox"
            id="is_completed"
            checked={isCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            disabled={isLoading}
          />
          <label htmlFor="is_completed" className="ml-2 text-sm text-gray-700">
            Mark as completed
          </label>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin mr-3" />
            Processing...
          </>
        ) : (
          <>
            {initialData ? <Pencil className="w-6 h-6 mr-2" /> : <></>}
            {submitButtonText}
          </>
        )}
      </button>
    </form>
  );
}


