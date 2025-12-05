import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Employees from './components/Employees';
import PayrollComp from './components/Payroll';
import Tasks from './components/Tasks';
import Assistant from './components/Assistant';
import Absences from './components/Absences';
import Recruitment from './components/Recruitment';
import Documents from './components/Documents';
import Reports from './components/Reports';
import SettingsComp from './components/Settings';
import CalendarView from './components/CalendarView';
import { initialEmployees, initialTasks, initialPayrolls, initialAbsences, initialNotifications, initialCandidates, initialDocuments, initialSettings } from './services/mockData';
import { Employee, Task, Payroll, PaymentStatus, Absence, Notification, Candidate, Document, AppSettings, EmployeeRole } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [payrolls, setPayrolls] = useState<Payroll[]>(initialPayrolls);
  const [absences, setAbsences] = useState<Absence[]>(initialAbsences);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [settings, setSettings] = useState<AppSettings>(initialSettings);
  
  // Data Persistence for Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
      const saved = localStorage.getItem('genuka-darkmode');
      return saved === 'true';
  });

  useEffect(() => {
      localStorage.setItem('genuka-darkmode', darkMode.toString());
  }, [darkMode]);

  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<{msg: string, type: 'success' | 'error'} | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
      setToast({msg, type});
      setTimeout(() => setToast(null), 3000);
  }

  const markNotificationsRead = () => {
      setNotifications(notifications.map(n => ({...n, read: true})));
      showToast("Toutes les notifications marquées comme lues", "success");
  }

  const addEmployee = (newEmp: Employee) => {
    setEmployees([...employees, newEmp]);
    const newPayroll: Payroll = {
        id: `p-${Date.now()}`,
        employeeId: newEmp.id,
        amount: newEmp.salary,
        month: 'Novembre 2023',
        status: PaymentStatus.PENDING
    };
    setPayrolls([...payrolls, newPayroll]);
    showToast(`Employé ${newEmp.name} ajouté avec succès`);
  };

  const hireCandidate = (candidate: Candidate) => {
      const newEmp: Employee = {
          id: Math.random().toString(36).substr(2, 9),
          name: candidate.name,
          email: candidate.email,
          role: EmployeeRole.DEV,
          salary: 4000,
          avatar: `https://picsum.photos/150/150?random=${Math.random()}`,
          joinedDate: new Date().toISOString().split('T')[0],
          status: 'Onboarding',
          performance: 50
      };
      addEmployee(newEmp);
  }

  const updatePayrollStatus = (id: string, status: PaymentStatus) => {
    setPayrolls(payrolls.map(p => p.id === id ? { ...p, status } : p));
    if (status === PaymentStatus.PAID) showToast('Paiement effectué via Taramoney');
  };

  const resetData = () => {
      if (window.confirm("Êtes-vous sûr de vouloir réinitialiser ?")) {
        setEmployees(initialEmployees);
        setTasks(initialTasks);
        setPayrolls(initialPayrolls);
        setCandidates(initialCandidates);
        setDocuments(initialDocuments);
        setAbsences(initialAbsences);
        showToast('Données réinitialisées');
      }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard 
          employees={employees} tasks={tasks} payrolls={payrolls} notifications={notifications}
          setActiveTab={setActiveTab} darkMode={darkMode} showToast={showToast}
        />;
      case 'employees':
        return <Employees 
          employees={employees} addEmployee={addEmployee} 
          searchQuery={searchQuery} darkMode={darkMode} showToast={showToast}
        />;
      case 'calendar':
        return <CalendarView 
          absences={absences} payrolls={payrolls} tasks={tasks} 
          darkMode={darkMode} showToast={showToast}
        />;
      case 'payroll':
        return <PayrollComp 
          payrolls={payrolls} employees={employees} 
          updatePayrollStatus={updatePayrollStatus} darkMode={darkMode} showToast={showToast}
        />;
      case 'tasks':
        return <Tasks 
          tasks={tasks} employees={employees} setTasks={setTasks} 
          darkMode={darkMode} searchQuery={searchQuery}
        />;
      case 'absences':
        return <Absences 
          absences={absences} employees={employees} setAbsences={setAbsences}
          darkMode={darkMode} showToast={showToast}
        />;
      case 'recruitment':
          return <Recruitment 
            candidates={candidates} setCandidates={setCandidates} hireCandidate={hireCandidate}
            darkMode={darkMode} showToast={showToast}
          />
      case 'documents':
          return <Documents documents={documents} setDocuments={setDocuments} darkMode={darkMode} showToast={showToast} />
      case 'reports':
          return <Reports employees={employees} absences={absences} darkMode={darkMode} />
      case 'settings':
          return <SettingsComp settings={settings} setSettings={setSettings} resetData={resetData} darkMode={darkMode} />
      case 'ai-assistant':
        return <Assistant />;
      default:
        return <Dashboard 
          employees={employees} tasks={tasks} payrolls={payrolls} notifications={notifications}
          setActiveTab={setActiveTab} darkMode={darkMode} showToast={showToast}
        />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} setActiveTab={setActiveTab}
      darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)}
      searchQuery={searchQuery} setSearchQuery={setSearchQuery}
      notifications={notifications} settings={settings}
      markNotificationsRead={markNotificationsRead}
    >
      {renderContent()}

      {/* Toast Notification */}
      {toast && (
          <div className={`fixed bottom-8 right-8 px-6 py-3 rounded-xl shadow-2xl text-white font-medium animate-fadeIn z-50 ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
              {toast.msg}
          </div>
      )}
    </Layout>
  );
};

export default App;