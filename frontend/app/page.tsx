'use client';

import { useState, useEffect } from 'react';
import { ListTodo, CheckCircle, Clock, Plus, LogOut, LayoutGrid, List, Rows3, Circle, CheckCircle2, Pencil, Trash2 } from 'lucide-react';
import { todoApi, Todo } from '@/lib/api';
import { authApi, User } from '@/lib/auth';
import TodoCard from '@/components/TodoCard';
import TodoCardGrid from '@/components/TodoCardGrid';
import TodoForm from '@/components/TodoForm';
import AuthForm from '@/components/AuthForm';
import Modal from '@/components/Modal';
import TodoDetailModal from '@/components/TodoDetailModal';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [viewingTodo, setViewingTodo] = useState<Todo | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [layout, setLayout] = useState<'grid' | 'list' | 'compact'>('list');

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      authApi.initAuth();
      const token = authApi.getToken();

      if (token) {
        const currentUser = await authApi.me();
        setUser(currentUser);
        await fetchTodos();
      }
    } catch {
      authApi.removeToken();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTodos = async () => {
    try {
      const data = await todoApi.getAll();
      setTodos(data);
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Failed to fetch todos');
    }
  };

  const handleAuth = async (data: { name?: string; email: string; password: string; password_confirmation?: string }) => {
    setIsSubmitting(true);
    setError(null);
    try {
      let response;
      if (authMode === 'login') {
        response = await authApi.login(data.email, data.password);
      } else {
        response = await authApi.register(
          data.name || '', 
          data.email, 
          data.password, 
          data.password_confirmation || ''
        );
      }

      if (response.data) {
        authApi.setToken(response.data.token);
        setUser(response.data.user);
        await fetchTodos();
      }
    } catch (error) {
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      
    } finally {
      authApi.removeToken();
      setAuthMode('login');
      setUser(null);
      setTodos([]);
    }
  };

  const handleCreate = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      const newTodo = await todoApi.create(formData);
      setTodos([newTodo, ...todos]);
      setShowAddModal(false);
    } catch (err) {
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggle = async (id: number, completed: boolean) => {
    const formData = new FormData();
    formData.append('is_completed', completed ? '1' : '0');

    try {
      const updatedTodo = await todoApi.update(id, formData);
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setShowEditModal(true);
  };

  const handleView = (todo: Todo) => {
    setViewingTodo(todo);
  };

  const handleUpdate = async (formData: FormData) => {
    if (!editingTodo) return;

    setIsSubmitting(true);
    try {
      const updatedTodo = await todoApi.update(editingTodo.id, formData);
      setTodos(todos.map(todo => todo.id === editingTodo.id ? updatedTodo : todo));
      setShowEditModal(false);
      setEditingTodo(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await todoApi.delete(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(error.response?.data?.message || 'Failed to delete todo');
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active' && todo.is_completed) return false;
    if (filter === 'completed' && !todo.is_completed) return false;

    if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false;

    return true;
  });

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.is_completed).length;
  const activeTodos = totalTodos - completedTodos;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-200 rounded-lg"></div>
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
          </div>
          <p className="text-black font-medium mt-6">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="inline-block p-3 bg-blue-600 rounded-lg mb-3">
              <ListTodo className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-blue-600 mb-1">
              Todo List
            </h1>
            <p className="text-gray-600 font-medium">
              {authMode === 'login' ? 'Welcome back!' : 'Create your account'}
            </p>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
            <AuthForm
              mode={authMode}
              onSubmit={handleAuth}
              onToggleMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              isLoading={isSubmitting}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-2 sm:py-3">
          <div className="flex flex-row items-start justify-between gap-3 sm:gap-4 py-1">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-blue-600 rounded-lg">
                <ListTodo className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-blue-600">
                  Todo List
          </h1>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Welcome, {user.name}!</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600/90 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors border-1 border-blue-600"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Task</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-colors border-1 border-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         {error && (
           <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg flex items-center justify-between">
             <p className="text-red-700 font-medium">{error}</p>
             <button
               onClick={() => setError(null)}
               className="text-red-700 hover:text-red-900 text-2xl font-bold transition-colors"
             >
               ×
             </button>
           </div>
         )}

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
           <div className="bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-blue-600/90 transition-colors">
             <div className="flex items-center justify-between mb-3 sm:mb-4">
               <div className="p-2 sm:p-3 bg-blue-100 rounded-lg">
                 <ListTodo className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
               </div>
               <div className="text-right">
                 <p className="text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider">Total</p>
                 <p className="text-4xl sm:text-5xl font-black text-black mt-1">{totalTodos}</p>
               </div>
             </div>
             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
               <div className="h-full bg-blue-600/90 rounded-lg" style={{ width: '100%' }} />
             </div>
           </div>

          <div className="bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-yellow-600/70 transition-colors">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="p-2 sm:p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600" />
              </div>
              <div className="text-right">
                <p className="text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider">Active</p>
                <p className="text-4xl sm:text-5xl font-black text-black mt-1">{activeTodos}</p>
              </div>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-yellow-600/70 rounded-full transition-all duration-500" 
                style={{ width: totalTodos > 0 ? `${(activeTodos / totalTodos) * 100}%` : '0%' }} 
              />
            </div>
          </div>

          <div className="bg-white border-1 border-b-3 rounded-lg p-4 sm:p-6 border-green-600/70 transition-colors sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="p-2 sm:p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <div className="text-right">
                <p className="text-gray-600 text-xs sm:text-sm font-bold uppercase tracking-wider">Completed</p>
                <p className="text-4xl sm:text-5xl font-black text-black mt-1">{completedTodos}</p>
              </div>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-600/70 rounded-full transition-all duration-500" 
                style={{ width: totalTodos > 0 ? `${(completedTodos / totalTodos) * 100}%` : '0%' }} 
              />
            </div>
          </div>
        </div>

        <div className="mx-auto">
          <div className="mb-6 bg-white border-1 border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Organize Your Tasks</h3>
                <p className="text-sm text-gray-600">Filter by priority and customize your view</p>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-700">VIEW:</span>
                <div className="flex items-center gap-1 bg-gray-100 border border-gray-300 rounded-lg p-1">
                  <button
                    onClick={() => setLayout('grid')}
                    className={`px-3 py-2 rounded transition-all ${
                      layout === 'grid'
                        ? 'bg-blue-600/90 text-white shadow-sm rounded-md'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                    title="Grid View"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setLayout('list')}
                    className={`px-3 py-2 rounded transition-all ${
                      layout === 'list'
                        ? 'bg-blue-600/90 text-white shadow-sm rounded-md'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">
                Priority Level
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => setPriorityFilter('all')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                    priorityFilter === 'all'
                      ? 'bg-blue-600/90 text-white border-1 border-blue-600'
                      : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'
                  }`}
                >
                  All Tasks
                </button>
                
                <button
                  onClick={() => setPriorityFilter('high')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                    priorityFilter === 'high'
                      ? 'bg-red-600/60 text-white border-1 border-red-600'
                      : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'
                  }`}
                >
                  High
                </button>

                <button
                  onClick={() => setPriorityFilter('medium')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                    priorityFilter === 'medium'
                      ? 'bg-yellow-600/60 text-white border-1 border-yellow-600'
                      : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'
                  }`}
                >
                  Medium
                </button>

                <button
                  onClick={() => setPriorityFilter('low')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                    priorityFilter === 'low'
                      ? 'bg-green-600/60 text-white border-1 border-green-600'
                      : 'bg-gray-50 text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-100'
                  }`}
                >
                  Low
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">
                Task Status
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${
                    filter === 'all'
                      ? 'bg-blue-600/90 text-white border-1 border-blue-600'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ListTodo className="w-4 h-4" />
                    <span>All Tasks</span>
                  </div>
                  <span className="text-lg font-black">{totalTodos}</span>
                </button>

                <button
                  onClick={() => setFilter('active')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${
                    filter === 'active'
                      ? 'bg-blue-600/90 text-white border-1 border-blue-600'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Active</span>
                  </div>
                  <span className="text-lg font-black">{activeTodos}</span>
                </button>

                <button
                  onClick={() => setFilter('completed')}
                  className={`px-4 py-3 rounded-lg font-semibold text-sm transition-all flex items-center justify-between ${
                    filter === 'completed'
                      ? 'bg-blue-600/90 text-white border-1 border-blue-600'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-400 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed</span>
                  </div>
                  <span className="text-lg font-black">{completedTodos}</span>
                </button>
              </div>
            </div>
          </div>

          <div>
            {filteredTodos.length === 0 ? (
              <div className="bg-white border-2 border-gray-200 rounded-lg p-16 text-center">
                <h3 className="text-3xl font-black text-black mb-3">
                  {filter === 'all' && priorityFilter === 'all' && 'No todos yet'}
                  {filter === 'active' && priorityFilter === 'all' && 'No active todos'}
                  {filter === 'completed' && priorityFilter === 'all' && 'No completed todos'}
                  {priorityFilter !== 'all' && `No ${priorityFilter} priority ${filter === 'all' ? 'tasks' : filter + ' tasks'} found`}
                </h3>
                <p className="text-gray-600 text-lg">
                  {filter === 'all' && priorityFilter === 'all' && 'Click the "Add Task" button to create your first task.'}
                  {filter === 'active' && priorityFilter === 'all' && 'Amazing! All your tasks are completed.'}
                  {filter === 'completed' && priorityFilter === 'all' && 'Complete some tasks to see them here.'}
                  {priorityFilter !== 'all' && filter === 'all' && `No ${priorityFilter} priority tasks yet. Try creating one or changing filters.`}
                  {priorityFilter !== 'all' && filter !== 'all' && `No ${priorityFilter} priority tasks in ${filter} status.`}
                </p>
              </div>
             ) : (
               <div className={
                 layout === 'grid' 
                   ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5'
                   : layout === 'compact'
                   ? 'space-y-2'
                   : 'space-y-4 sm:space-y-5'
               }>
                 {filteredTodos.map(todo => (
                   layout === 'compact' ? (
                     <div
                       key={todo.id}
                       className="group bg-white/90 p-6"
                     >
                       <button
                         onClick={() => handleToggle(todo.id, !todo.is_completed)}
                         className="flex-shrink-0"
                       >
                         {todo.is_completed ? (
                           <CheckCircle2 className="w-5 h-5 text-green-600" />
                         ) : (
                           <Circle className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                         )}
                       </button>
                       
                       <div className="flex-1 min-w-0">
                         <h3 className={`font-semibold truncate ${
                           todo.is_completed ? 'text-gray-500 line-through' : 'text-gray-900'
                         }`}>
                           {todo.title}
                         </h3>
                       </div>

                       <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                         todo.priority === 'high' 
                           ? 'bg-red-100 text-red-700'
                           : todo.priority === 'medium'
                           ? 'bg-yellow-100 text-yellow-700'
                           : 'bg-green-100 text-green-700'
                       }`}>
                         {todo.priority}
                       </span>

                       <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button
                           onClick={() => handleEdit(todo)}
                           className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                         >
                           <Pencil className="w-4 h-4" />
                         </button>
                         <button
                           onClick={() => handleDelete(todo.id)}
                           className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                         >
                           <Trash2 className="w-4 h-4" />
                         </button>
                       </div>
                     </div>
                   ) : layout === 'grid' ? (
                     <TodoCardGrid
                       key={todo.id}
                       todo={todo}
                       onToggle={handleToggle}
                       onEdit={handleEdit}
                       onDelete={handleDelete}
                       onView={handleView}
                       getFileUrl={todoApi.getFileUrl}
                     />
                   ) : (
                     <TodoCard
                       key={todo.id}
                       todo={todo}
                       onToggle={handleToggle}
                       onEdit={handleEdit}
                       onDelete={handleDelete}
                       onView={handleView}
                       getFileUrl={todoApi.getFileUrl}
                     />
                   )
                 ))}
               </div>
             )}
          </div>
        </div>
      </main>

      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Todo"
      >
        <TodoForm
          onSubmit={handleCreate}
          submitButtonText="Save"
          isLoading={isSubmitting}
        />
      </Modal>

      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingTodo(null);
        }}
        title="Edit Todo"
      >
        {editingTodo && (
          <TodoForm
            onSubmit={handleUpdate}
            initialData={{
              title: editingTodo.title,
              description: editingTodo.description || '',
              is_completed: editingTodo.is_completed,
              priority: editingTodo.priority,
            }}
            submitButtonText="Update"
            isLoading={isSubmitting}
          />
        )}
      </Modal>

      {viewingTodo && (
        <TodoDetailModal
          todo={viewingTodo}
          onClose={() => setViewingTodo(null)}
        />
      )}
    </div>
  );
}
