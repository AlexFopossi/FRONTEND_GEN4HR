import React, { useState } from 'react';
import { Task, TaskStatus, Employee } from '../types';
import { UserPlus, Star, ChevronRight, Check, X, Mail, Briefcase, Plus, Clock, CheckCircle2, AlertCircle, Filter } from 'lucide-react';

interface TasksProps {
    tasks: Task[];
    employees: Employee[];
    setTasks: (tasks: Task[]) => void;
    darkMode: boolean;
    searchQuery: string;
}

const Tasks: React.FC<TasksProps> = ({ tasks, employees, setTasks, darkMode, searchQuery }) => {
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


    const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
        setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    };

    const getPriorityColor = (p: string) => {
        switch (p) {
            case 'High': return 'text-red-600 bg-red-50 border-red-100';
            case 'Medium': return 'text-amber-600 bg-amber-50 border-amber-100';
            default: return 'text-blue-600 bg-blue-50 border-blue-100';
        }
    }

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
        <div className="h-full flex flex-col">
            {/* <div className="mb-6"> */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Tâches RH</h2>
                    <p className="text-slate-500 text-sm">Suivi des activités et des délais</p>
                </div>
                <div className="flex gap-2">
                    <div className={`flex items-center gap-1 p-1 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                        {['High', 'Medium', 'Low'].map(p => (
                            <button
                                key={p}
                                onClick={() => setFilterPriority(filterPriority === p ? null : p)}
                                className={`px-3 py-1 text-xs rounded-md transition-colors ${filterPriority === p ? 'bg-slate-200 text-slate-800 font-bold' : 'text-slate-500 hover:bg-slate-100'}`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                    <button className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors">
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
                                                <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${getPriorityColor(task.priority)}`}>
                                                    {task.priority.toUpperCase()}
                                                </span>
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
            </div>
        </div>
            );
};

            export default Tasks;