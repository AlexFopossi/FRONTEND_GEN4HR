import React from 'react';
import { 
  Employee, Task, Payroll, Notification, TaskStatus 
} from '../types';
import { 
  TrendingUp, Users, CheckCircle, Clock, Plus, Zap, CalendarDays 
} from 'lucide-react';
import { 
  ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid 
} from 'recharts';

// Import des mockData
import { 
  initialEmployees, 
  initialTasks, 
  initialPayrolls, 
  initialNotifications 
} from '../services/mockData'; // <-- adapte le chemin selon ton projet

interface DashboardProps {
  darkMode: boolean;
  setActiveTab: (tab: string) => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const StatCard = ({ title, value, icon: Icon, color, trend, darkMode }: any) => (
  <div className={`p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl shadow-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      {trend && (
        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
          <TrendingUp size={12} /> {trend}
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ darkMode, setActiveTab, showToast }) => {
  // Utilisation des mockData
  const employees: Employee[] = initialEmployees;
  const tasks: Task[] = initialTasks;
  const payrolls: Payroll[] = initialPayrolls;
  const notifications: Notification[] = initialNotifications;

  const totalPayroll = employees.reduce((acc, curr) => acc + curr.salary, 0);
  const pendingTasks = tasks.filter(t => t.status !== TaskStatus.DONE).length;

  const salaryData = employees.map(e => ({ name: e.name.split(' ')[0], salary: e.salary }));

  return (
    <div className="space-y-6">
      {/* Actions rapides */}
      <div className="flex gap-4 overflow-x-auto pb-2 items-center justify-center">
        <button onClick={() => setActiveTab('employees')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
          <Plus size={18} /> Ajouter Employé
        </button>
        <button onClick={() => setActiveTab('payroll')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
          <Zap size={18} /> Payer Salaires
        </button>
        <button onClick={() => setActiveTab('absences')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
          <CalendarDays size={18} /> Gérer Congés
        </button>
        <button onClick={() => setActiveTab('tasks')} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
          <Plus size={18} /> Ajouter Tâche
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Employés" value={employees.length} icon={Users} color="bg-blue-500" trend="+2 ce mois" darkMode={darkMode} />
        <StatCard title="Masse Salariale" value={`${totalPayroll.toLocaleString()} XAF`} icon={TrendingUp} color="bg-violet-500" darkMode={darkMode} />
        <StatCard title="Tâches en cours" value={pendingTasks} icon={Clock} color="bg-amber-500" darkMode={darkMode} />
        <StatCard title="Tâches terminées" value={tasks.length - pendingTasks} icon={CheckCircle} color="bg-emerald-500" trend="+12% vs M-1" darkMode={darkMode} />
      </div>

      {/* Graphiques + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graphique salaires */}
        <div className={`col-span-2 p-6 rounded-2xl border shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Répartition des Salaires</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#334155" : "#f1f5f9"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', backgroundColor: darkMode ? '#1e293b' : '#fff', color: darkMode ? '#fff' : '#000' }} cursor={{ fill: darkMode ? '#334155' : '#f8fafc' }} />
                {/* <Bar dataKey="salary" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} /> */}
                <Bar dataKey="salary" fill="#F4A300" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Notifications */}
        <div className={`p-6 rounded-2xl border shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
          <h3 className={`text-lg font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Activité Récente</h3>
          <div className="space-y-4">
            {notifications.slice(0, 4).map(n => (
              <div key={n.id} className="flex gap-3 items-start">
                <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${n.type === 'success' ? 'bg-emerald-500' : n.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                <div>
                  <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{n.title}</p>
                  <p className="text-xs text-slate-500">{n.date}</p>
                </div>
              </div>
            ))}
            <button onClick={() => showToast("Historique complet chargé", "success")} className="w-full mt-4 py-2 text-sm text-genuka-500 hover:bg-genuka-500/10 rounded-lg transition-colors">
              Voir tout l'historique
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;