import React, { useState } from 'react';
import { Task, TaskStatus, Employee } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { UserPlus, Star, ChevronRight, Check, X, Mail, Briefcase, Plus, Clock, CheckCircle2, AlertCircle, Filter } from 'lucide-react';

interface TasksProps {
    tasks: Task[];
    employees: Employee[];
    setTasks: (tasks: Task[]) => void;
    darkMode: boolean;
    searchQuery: string;
    showToast: (msg: string, type: 'success' | 'error') => void;
}

const Tasks: React.FC<TasksProps> = ({ tasks, employees, setTasks, darkMode, searchQuery, showToast }) => {
    const [filterPriority, setFilterPriority] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState<Partial<Task>>({
        title: '',
        description: '',
        assigneeId: '',
        status: "", //TODO ---- TaskStatus
        dueDate: '',
        priority: 'Medium'
    });

    const handleSubmit = () => {
  // Validation simple
  if (!newTask.title || !newTask.assigneeId) {
    alert("Merci de remplir au moins le titre, l'assignée et le statut.");
    return;
  }

  const taskToAdd: Task = {
    id: uuidv4(),
    title: newTask.title || "",
    description: newTask.description || "",
    assigneeId: newTask.assigneeId || "",
    status: "TODO",
    dueDate: newTask.dueDate || "",
  };

  // Ajout dans la liste
  setTasks([...tasks, taskToAdd]);

  // Reset du formulaire
  setNewTask({
    title: "",
    description: "",
    assigneeId: "",
    status: "TODO",
    dueDate: "",
  });

  // Fermer le modal
  setIsModalOpen(false);
};



    const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
        setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
        showToast(`Statut mis à jour: ${status}`, 'success');
    };

    const columns = [
        { id: TaskStatus.TODO, label: 'À faire', color: darkMode ? 'bg-slate-800' : 'bg-slate-100' },
        { id: TaskStatus.IN_PROGRESS, label: 'En cours', color: darkMode ? 'bg-blue-900/20' : 'bg-blue-50' },
        { id: TaskStatus.DONE, label: 'Terminé', color: darkMode ? 'bg-emerald-900/20' : 'bg-emerald-50' },
    ];

    const filteredTasks = tasks.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPriority = filterPriority ? t.priority === filterPriority : true;
        return matchesSearch && matchesPriority;
    });

    return (
        <div className="space-y-6">
            {/* <div className="mb-6"> */}
            
                <div className="flex justify-between items-center">
                    <div>
                    <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Tâches RH</h2>
                    <p className="text-slate-500 text-sm">Suivi des activités et des délais</p>
                    </div>
               
                    <button
                     onClick={() => setIsModalOpen(true)}
                     className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors">
                        <Plus size={18} />
                        <span> Tâche</span>
                    </button>
                </div>

                {/* <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Recrutement (ATS)</h2>
                        <p className="text-slate-500 text-sm">Suivez vos candidats et transformez-les en employés</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-genuka-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-genuka-700 transition-colors shadow-lg shadow-genuka-500/30"
                    >
                        <UserPlus size={18} />
                        <span>Nouvelle Tâche</span>
                    </button>

                </div> */}

                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
                    {columns.map(col => (
                        <div key={col.id} className={`flex flex-col rounded-2xl ${col.color} p-4 h-full border ${darkMode ? 'border-slate-700' : 'border-transparent'}`}>
                            <h3 className={`font-bold mb-4 flex items-center justify-between ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                                {col.label}
                                <span className="bg-white/50 px-2 py-0.5 rounded-full text-xs text-slate-600">{filteredTasks.filter(t => t.status === col.id).length}</span>
                            </h3>
                            <div className="space-y-3 overflow-y-auto flex-1 pr-2">
                                {filteredTasks.filter(t => t.status === col.id).map(task => {
                                    const assignee = employees.find(e => e.id === task.assigneeId);
                                    return (
                                        <div key={task.id} className={`p-4 rounded-xl shadow-sm border transition-all cursor-pointer group hover:shadow-md ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-750' : 'bg-white border-slate-100/50'}`}>
                                            <div className="flex justify-between items-start mb-2">
                               
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {col.id !== TaskStatus.TODO && (
                                                        <button onClick={() => handleStatusChange(task.id, TaskStatus.TODO)} className="p-1 hover:bg-slate-100 rounded" title="Move to Todo">
                                                            <AlertCircle size={14} className="text-slate-400" />
                                                        </button>
                                                    )}
                                                    {col.id !== TaskStatus.IN_PROGRESS && (
                                                        <button onClick={() => handleStatusChange(task.id, TaskStatus.IN_PROGRESS)} className="p-1 hover:bg-slate-100 rounded" title="Move to In Progress">
                                                            <Clock size={14} className="text-blue-400" />
                                                        </button>
                                                    )}
                                                    {col.id !== TaskStatus.DONE && (
                                                        <button onClick={() => handleStatusChange(task.id, TaskStatus.DONE)} className="p-1 hover:bg-slate-100 rounded" title="Move to Done">
                                                            <CheckCircle2 size={14} className="text-emerald-400" />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            <h4 className={`font-semibold text-sm mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{task.title}</h4>
                                            <p className="text-xs text-slate-500 mb-3 line-clamp-2">{task.description}</p>
                                            <div className={`flex items-center justify-between pt-2 border-t ${darkMode ? 'border-slate-700' : 'border-slate-50'}`}>
                                                <div className="flex items-center gap-2">
                                                    <img src={assignee?.avatar || "https://picsum.photos/30"} className="w-6 h-6 rounded-full" alt="Assignee" />
                                                    <span className="text-xs text-slate-500">{assignee?.name.split(' ')[0]}</span>
                                                </div>
                                                <span className="text-[10px] text-slate-400 font-medium">{task.dueDate}</span>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
                    {/* New Absence Modal */}
                    {isModalOpen && (
                    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className={`rounded-2xl shadow-2xl p-6 w-full max-w-md ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
                        
                        {/* Header */}
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Nouvelle Tâche</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <X size={20}/>
                            </button>
                        </div>

                        {/* Form */}
                        <div className="space-y-4">
                            {/* Title */}
                            <div>
                            <label className="block text-sm font-medium mb-1 opacity-70">Intitulé de la tâche</label>
                            <input
                                type="text"
                                className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                value={newTask.title}
                                onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                            />
                            </div>

                            {/* Description */}
                            <div>
                            <label className="block text-sm font-medium mb-1 opacity-70">Description</label>
                            <textarea
                                rows={3}
                                className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                value={newTask.description}
                                onChange={e => setNewTask({ ...newTask, description: e.target.value })}
                            ></textarea>
                            </div>

                            {/* Assignee */}
                            <div>
                            <label className="block text-sm font-medium mb-1 opacity-70">Attribuer à</label>
                            <select
                                className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                value={newTask.assigneeId}
                                onChange={e => setNewTask({ ...newTask, assigneeId: e.target.value })}
                            >
                                <option value="">-- Choisir un employé --</option>
                                {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.name}</option>
                                ))}
                            </select>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm font-medium mb-1 opacity-70">Statut</label>
                                <input
                                    type="text"
                                    value="A FAIRE"
                                    disabled
                                    className={`w-full p-2.5 rounded-lg border outline-none 
                                    ${darkMode ? 'bg-slate-700 border-slate-600 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'}
                                    `}
                                />
                            </div>


                        </div>

                        {/* Actions */}
                        <div className="mt-8 flex justify-end gap-3">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg opacity-70 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                            Annuler
                            </button>
                            <button onClick={handleSubmit} className="px-4 py-2 bg-genuka-600 text-white rounded-lg hover:bg-genuka-700">
                            Créer
                            </button>
                        </div>
                        </div>
                    </div>
                    )}
            </div>
    
            );
};

            export default Tasks;