import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Trash2, User, List as ListIcon, X, Loader2, LogOut } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';

type Assignee = 'husband' | 'wife';

interface List {
  id: string;
  title: string;
  color: string;
  createdAt?: string;
}

interface Task {
  id: string;
  title: string;
  assignee: Assignee;
  listId: string;
  isCompleted: boolean;
  createdAt?: string;
}

const COLORS = [
  'bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-orange-500', 'bg-purple-500', 'bg-pink-500', 'bg-yellow-500', 'bg-indigo-500'
];

async function fetchLists(): Promise<List[]> {
  const res = await fetch('/api/lists');
  if (!res.ok) throw new Error('Failed to fetch lists');
  return res.json();
}

async function fetchTasks(): Promise<Task[]> {
  const res = await fetch('/api/tasks');
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
}

async function createList(list: { title: string; color: string }): Promise<List> {
  const res = await fetch('/api/lists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(list),
  });
  if (!res.ok) throw new Error('Failed to create list');
  return res.json();
}

async function createTask(task: { title: string; assignee: string; listId: string; isCompleted: boolean }): Promise<Task> {
  const res = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
}

async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  const res = await fetch(`/api/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error('Failed to update task');
  return res.json();
}

async function deleteTaskApi(id: string): Promise<void> {
  const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete task');
}

export default function Home() {
  const queryClient = useQueryClient();
  const { user, signOut } = useAuth();
  
  const { data: lists = [], isLoading: listsLoading } = useQuery({
    queryKey: ['lists'],
    queryFn: fetchLists,
  });

  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const [activeTab, setActiveTab] = useState<'all' | 'husband' | 'wife'>('all');
  const [activeListId, setActiveListId] = useState<string>('');
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState<Assignee>('husband');
  const [isInputFocused, setIsInputFocused] = useState(false);

  const [isCreatingList, setIsCreatingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [newListColor, setNewListColor] = useState(COLORS[0]);

  // Set default active list when lists are loaded
  useEffect(() => {
    if (lists.length > 0 && !activeListId) {
      setActiveListId(lists[0].id);
    }
  }, [lists, activeListId]);

  // Update assignee based on active tab
  useEffect(() => {
    if (activeTab === 'husband') setNewTaskAssignee('husband');
    if (activeTab === 'wife') setNewTaskAssignee('wife');
  }, [activeTab]);

  const createListMutation = useMutation({
    mutationFn: createList,
    onSuccess: (newList) => {
      queryClient.invalidateQueries({ queryKey: ['lists'] });
      setActiveListId(newList.id);
      setNewListTitle('');
      setIsCreatingList(false);
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setNewTaskTitle('');
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Task> }) => updateTask(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: deleteTaskApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !activeListId) return;
    createTaskMutation.mutate({
      title: newTaskTitle,
      assignee: newTaskAssignee,
      listId: activeListId,
      isCompleted: false,
    });
  };

  const addList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;
    createListMutation.mutate({
      title: newListTitle,
      color: newListColor,
    });
  };

  const toggleTask = (id: string, currentState: boolean) => {
    updateTaskMutation.mutate({ id, updates: { isCompleted: !currentState } });
  };

  const deleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const filteredTasks = tasks.filter(t => {
    if (activeTab !== 'all' && t.assignee !== activeTab) return false;
    if (t.listId !== activeListId) return false;
    return true;
  });

  const activeCount = tasks.filter(t => !t.isCompleted).length;
  const isLoading = listsLoading || tasksLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F2F2F7] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-500">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F2F2F7] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 ios-blur pt-safe-top pb-2 px-6">
        <div className="flex justify-between items-end pt-12 pb-2">
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-1">
              {format(new Date(), 'EEEE, d MMMM')}
            </p>
            <h1 className="text-3xl font-bold text-black tracking-tight">
              Задачи
              <span className="ml-3 inline-flex items-center justify-center bg-gray-200 text-gray-600 text-sm font-bold w-7 h-7 rounded-full align-middle -mt-1">
                {activeCount}
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-blue-600 font-bold text-xs">M</div>
              <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex items-center justify-center text-pink-600 font-bold text-xs">Ж</div>
            </div>
            <button
              onClick={signOut}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors ios-button"
              title={user?.email || 'Выйти'}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 mt-4 max-w-md mx-auto">
        {/* Segmented Control (Assignee Filter) */}
        <div className="bg-[#E3E3E8] p-1 rounded-xl flex mb-6">
          {(['all', 'husband', 'wife'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-1.5 text-sm font-medium rounded-[7px] capitalize transition-all duration-200",
                activeTab === tab 
                  ? "bg-white text-black shadow-sm" 
                  : "text-gray-500 hover:text-gray-700"
              )}
              data-testid={`filter-${tab}`}
            >
              {tab === 'all' ? 'Все' : tab === 'husband' ? 'Муж' : 'Жена'}
            </button>
          ))}
        </div>

        {/* Lists Horizontal Scroll */}
        <div className="mb-6 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-3">
            {lists.map(list => (
              <button
                key={list.id}
                onClick={() => setActiveListId(list.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
                  activeListId === list.id 
                    ? "bg-black text-white border-black shadow-md scale-[1.02]" 
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                )}
                data-testid={`list-${list.id}`}
              >
                <div className={cn("w-2 h-2 rounded-full", list.color)} />
                {list.title}
              </button>
            ))}
            <button
              onClick={() => setIsCreatingList(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-white/50 text-gray-500 border border-gray-200/50 hover:bg-white hover:border-gray-300 transition-all"
              data-testid="button-new-list"
            >
              <Plus className="w-4 h-4" />
              Новый лист
            </button>
          </div>
        </div>

        {/* Create List Modal/Form */}
        <AnimatePresence>
          {isCreatingList && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden"
            >
              <div className="ios-card p-4 bg-white relative">
                <button 
                  onClick={() => setIsCreatingList(false)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
                  data-testid="button-close-list-form"
                >
                  <X className="w-4 h-4" />
                </button>
                <h3 className="text-sm font-semibold mb-3">Создать новый список</h3>
                <form onSubmit={addList} className="flex flex-col gap-3">
                  <input
                    type="text"
                    autoFocus
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    placeholder="Название списка..."
                    className="w-full bg-gray-100 border-none rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20"
                    data-testid="input-list-title"
                  />
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {COLORS.map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setNewListColor(color)}
                        className={cn(
                          "w-6 h-6 rounded-full flex-shrink-0 transition-all",
                          color,
                          newListColor === color ? "ring-2 ring-offset-2 ring-black scale-110" : "opacity-70 hover:opacity-100"
                        )}
                        data-testid={`color-${color}`}
                      />
                    ))}
                  </div>
                  <button 
                    type="submit"
                    disabled={!newListTitle.trim() || createListMutation.isPending}
                    className="w-full bg-black text-white rounded-lg py-2 text-sm font-medium disabled:opacity-50"
                    data-testid="button-create-list"
                  >
                    {createListMutation.isPending ? 'Создание...' : 'Создать'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Task Input */}
        <form onSubmit={addTask} className="mb-8 relative group">
          <div className={cn(
            "ios-card p-1 transition-all duration-300 flex items-center",
            isInputFocused ? "ring-2 ring-blue-500/20 shadow-lg" : "shadow-sm"
          )}>
            <button 
              type="button"
              onClick={() => {
                if (activeTab === 'all') {
                   setNewTaskAssignee(newTaskAssignee === 'husband' ? 'wife' : 'husband');
                }
              }}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors mx-1",
                newTaskAssignee === 'husband' ? "bg-blue-100 text-blue-600" : "bg-pink-100 text-pink-600",
                activeTab !== 'all' && "opacity-50 cursor-not-allowed"
              )}
              title={activeTab !== 'all' ? "Исполнитель выбран вкладкой" : "Сменить исполнителя"}
              data-testid="button-toggle-assignee"
            >
              <User className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              placeholder={`Добавить в "${lists.find(l => l.id === activeListId)?.title || ''}"...`}
              className="flex-1 bg-transparent border-none h-12 focus:ring-0 text-[17px] px-3 placeholder:text-gray-400"
              data-testid="input-task"
            />
            <button 
              type="submit"
              disabled={!newTaskTitle.trim() || createTaskMutation.isPending}
              className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center mr-1 disabled:opacity-50 disabled:bg-gray-300 transition-all ios-button"
              data-testid="button-add"
            >
              {createTaskMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-6 h-6" />}
            </button>
          </div>
          <div className="absolute -bottom-5 left-4 text-[10px] text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
             {activeTab === 'all' ? "Нажми на иконку, чтобы сменить исполнителя" : "Исполнитель определен вкладкой"}
          </div>
        </form>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode='popLayout'>
            {filteredTasks.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-20 text-gray-400"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ListIcon className="w-8 h-8 text-gray-300" />
                </div>
                <p>В списке "{lists.find(l => l.id === activeListId)?.title}" нет задач</p>
              </motion.div>
            ) : (
              filteredTasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group"
                >
                  <div className={cn(
                    "ios-card p-4 flex items-center gap-4 transition-all duration-200",
                    task.isCompleted && "bg-gray-50/50"
                  )}>
                    <button
                      onClick={() => toggleTask(task.id, task.isCompleted)}
                      className={cn(
                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ios-button",
                        task.isCompleted 
                          ? "bg-blue-500 border-blue-500 text-white" 
                          : "border-gray-300 hover:border-blue-400"
                      )}
                      data-testid={`check-task-${task.id}`}
                    >
                      {task.isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-[17px] leading-snug transition-all duration-300 truncate",
                        task.isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                      )}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-[12px] text-gray-400 flex items-center gap-1">
                          <span className={cn(
                            "w-2 h-2 rounded-full inline-block",
                            task.assignee === 'husband' ? "bg-blue-400" : "bg-pink-400"
                          )} />
                          {task.assignee === 'husband' ? 'Муж' : 'Жена'}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 -mr-2 ios-button"
                      data-testid={`delete-task-${task.id}`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
