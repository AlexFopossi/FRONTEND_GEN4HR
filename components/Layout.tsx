import React, { useState } from 'react';
import { 
  Users, 
  CreditCard, 
  CheckSquare, 
  LayoutDashboard, 
  Sparkles,
  LogOut,
  Bell,
  Search,
  Moon,
  Sun,
  CalendarDays,
  Briefcase,
  FolderOpen,
  BarChart3,
  Settings,
  Check
} from 'lucide-react';
import { Notification, AppSettings } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  notifications: Notification[];
  settings: AppSettings;
  markNotificationsRead: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, activeTab, setActiveTab, 
  darkMode, toggleDarkMode,
  searchQuery, setSearchQuery,
  notifications, settings, markNotificationsRead
}) => {
  const [showNotifs, setShowNotifs] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'employees', label: 'Employés', icon: Users },
    //{ id: 'calendar', label: 'Calendrier', icon: CalendarDays }, // Added Calendar
    //{ id: 'recruitment', label: 'Recrutement', icon: Briefcase },
    { id: 'payroll', label: 'Paie & Taramoney', icon: CreditCard },
    { id: 'tasks', label: 'Tâches', icon: CheckSquare },
   // { id: 'absences', label: 'Congés', icon: Sun }, // Changed Icon
    { id: 'documents', label: 'Documents', icon: FolderOpen },
    { id: 'reports', label: 'Rapports', icon: BarChart3 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
    //{ id: 'ai-assistant', label: 'Genuka AI', icon: Sparkles },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Sidebar */}
      <aside className={`w-64 border-r flex flex-col shadow-sm z-10 transition-colors duration-300 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className={`p-6 border-b flex items-center gap-2 ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
          {/* <div className="w-8 h-8 bg-gradient-to-br from-genuka-500 to-genuka-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-genuka-500/30"> */}
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-genuka-500/30">
            {settings.companyName.charAt(0)}
          </div>
          <span className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>{settings.companyName}<span className="text-genuka-500">HR</span></span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-genuka-500/10 text-genuka-500 shadow-sm font-medium' 
                    : `${darkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}`
                }`}
              >
                <Icon size={20} className={`${isActive ? 'text-genuka-500' : `${darkMode ? 'text-slate-500 group-hover:text-slate-300' : 'text-slate-400 group-hover:text-slate-600'}`}`} />
                <span>{item.label}</span>
                {item.id === 'ai-assistant' && (
                  <span className="ml-auto flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-purple-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className={`p-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
             <button 
                onClick={toggleDarkMode}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg mb-4 transition-colors ${darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-500 hover:bg-slate-100'}`}
             >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                <span className="text-sm">{darkMode ? 'Mode Clair' : 'Mode Sombre'}</span>
             </button>
            <div 
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:shadow-md transition-all ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-100'}`}
            >
                <img src="https://picsum.photos/100/100?random=user" alt="Admin" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-800'}`}>Alex Admin</p>
                    <p className="text-xs text-slate-500 truncate">RH Manager</p>
                </div>
                <button className="text-slate-400 hover:text-red-500 transition-colors">
                    <LogOut size={18} />
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Header */}
        <header className={`h-16 backdrop-blur-md border-b flex items-center justify-between px-8 sticky top-0 z-20 transition-colors duration-300 ${darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-slate-200'}`}>
            <h2 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {menuItems.find(m => m.id === activeTab)?.label}
            </h2>

            {/* Global Search */}
            <div className="flex-1 max-w-md mx-8 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Rechercher (Ctrl+K)" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:ring-2 focus:ring-genuka-500 outline-none transition-colors ${darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800'}`}
                />
            </div>

            <div className="flex items-center gap-4 relative">
                <button 
                    onClick={() => setShowNotifs(!showNotifs)}
                    className={`p-2 rounded-full transition-colors relative ${darkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-400 hover:text-genuka-600 hover:bg-genuka-50'}`}
                >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white ring-1 ring-red-500"></span>
                    )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifs && (
                    <div className="absolute top-12 right-0 w-80 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-fadeIn">
                        <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                            <h4 className="font-semibold text-slate-700 text-sm">Notifications</h4>
                            <button onClick={markNotificationsRead} className="text-xs text-genuka-600 font-medium cursor-pointer hover:underline flex items-center gap-1">
                                <Check size={12}/> Tout lire
                            </button>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                            {notifications.length === 0 ? (
                                <p className="p-4 text-center text-sm text-slate-500">Aucune notification</p>
                            ) : (
                                notifications.map(n => (
                                    <div key={n.id} className={`p-3 border-b border-slate-50 hover:bg-slate-50 transition-colors ${!n.read ? 'bg-blue-50/30' : ''}`}>
                                        <div className="flex gap-2">
                                            <div className={`w-2 h-2 mt-1.5 rounded-full ${n.type === 'success' ? 'bg-emerald-500' : n.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">{n.title}</p>
                                                <p className="text-xs text-slate-500 line-clamp-2">{n.message}</p>
                                                <p className="text-[10px] text-slate-400 mt-1">{n.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>

        {/* Scrollable Content Area */}
        <div className={`flex-1 overflow-y-auto p-8 scroll-smooth ${darkMode ? 'text-slate-200' : 'text-slate-600'}`}>
          <div className="max-w-7xl mx-auto animate-fadeIn">
            {children}
          </div>
        </div>
        
        {/* Background Decor */}
        <div className={`absolute top-0 left-0 w-full h-96 bg-gradient-to-b pointer-events-none -z-10 ${darkMode ? 'from-green-900/20 to-transparent' : 'from-green-50/50 to-transparent'}`}></div>
      </main>
    </div>
  );
};

export default Layout;