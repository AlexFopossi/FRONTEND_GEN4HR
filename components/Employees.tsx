import React, { useState } from 'react';
import { Employee, EmployeeRole } from '../types';
import { Plus, Search, Mail, Briefcase, FileText, X, Sparkles, Network, List } from 'lucide-react';
import { generateJobDescription, generateContract } from '../services/geminiService';

interface EmployeesProps {
  employees: Employee[];
  addEmployee: (emp: Employee) => void;
  searchQuery: string;
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const Employees: React.FC<EmployeesProps> = ({ employees, addEmployee, searchQuery, darkMode, showToast }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'org'>('list'); // New Feature: Org Chart
  const [contractModal, setContractModal] = useState<{open: boolean, content: string}>({open: false, content: ''});
  const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({
    role: EmployeeRole.DEV,
    avatar: `https://picsum.photos/150/150?random=${Math.random()}`,
    status: 'Onboarding',
    performance: 50
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState('');

  const filteredEmployees = employees.filter(e => 
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    e.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    if (newEmployee.name && newEmployee.email && newEmployee.salary) {
      addEmployee({
        id: Math.random().toString(36).substr(2, 9),
        joinedDate: new Date().toISOString().split('T')[0],
        ...newEmployee
      } as Employee);
      setIsModalOpen(false);
      setNewEmployee({role: EmployeeRole.DEV, status: 'Onboarding', performance: 50});
      setGeneratedDesc('');
    }
  };

  const handleGenerateDesc = async () => {
    setIsGenerating(true);
    const desc = await generateJobDescription(newEmployee.role || 'Employé', 'Java, Angular, Teamwork');
    setGeneratedDesc(desc);
    setIsGenerating(false);
    showToast('Description générée par IA', 'success');
  };

  const handleGenerateContract = async (emp: Employee) => {
      setContractModal({open: true, content: 'Génération du contrat en cours avec Gemini...'});
      const contract = await generateContract(emp.name, emp.role, emp.salary, emp.joinedDate);
      setContractModal({open: true, content: contract});
      showToast('Contrat généré avec succès', 'success');
  }

  const handleDownloadPDF = () => {
      showToast("Téléchargement du contrat PDF...", 'success');
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Employés</h2>
          <p className="text-slate-500 text-sm">Gérez votre équipe et vos talents</p>
        </div>
        <div className="flex gap-2">
            <div className={`flex p-1 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-slate-200 text-slate-800' : 'text-slate-400'}`}>
                    <List size={18}/>
                </button>
                <button onClick={() => setViewMode('org')} className={`p-2 rounded-lg transition-colors ${viewMode === 'org' ? 'bg-slate-200 text-slate-800' : 'text-slate-400'}`}>
                    <Network size={18}/>
                </button>
            </div>
            <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-genuka-600 hover:bg-genuka-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-genuka-500/30"
            >
            <Plus size={18} />
            <span>Ajouter</span>
            </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredEmployees.map((emp) => (
            <div key={emp.id} className={`rounded-2xl border p-6 shadow-sm hover:shadow-md transition-all group relative overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full ${emp.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : emp.status === 'Onboarding' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                    {emp.status}
                </div>
                <div className="flex flex-col items-center text-center">
                    <img src={emp.avatar} alt={emp.name} className={`w-24 h-24 rounded-full object-cover border-4 mb-4 shadow-sm ${darkMode ? 'border-slate-700' : 'border-slate-50'}`} />
                    <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{emp.name}</h3>
                    <span className="text-genuka-600 bg-genuka-50 px-3 py-1 rounded-full text-xs font-medium mt-1 mb-4">{emp.role}</span>
                    
                    {/* Performance Bar */}
                    <div className="w-full mb-4 px-4">
                        <div className="flex justify-between text-xs mb-1 text-slate-400">
                            <span>Performance</span>
                            <span>{emp.performance}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500" style={{width: `${emp.performance}%`}}></div>
                        </div>
                    </div>

                    <div className={`w-full space-y-3 pt-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-50'}`}>
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                            <Mail size={16} />
                            <span className="truncate">{emp.email}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <Briefcase size={16} />
                                <span>{emp.salary.toLocaleString()} €</span>
                            </div>
                            <button 
                                onClick={() => handleGenerateContract(emp)}
                                className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 flex items-center gap-1"
                                title="Générer Contrat IA"
                            >
                                <FileText size={12}/> Contrat
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            ))}
        </div>
      ) : (
          <div className={`flex flex-col items-center justify-center p-12 rounded-3xl border border-dashed ${darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}>
              <div className="relative flex flex-col items-center">
                   {/* Fake Manager */}
                   <div className="w-48 p-4 bg-purple-600 text-white rounded-2xl shadow-lg z-10 text-center mb-8">
                        <img src="https://picsum.photos/100/100?random=CEO" className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-white"/>
                        <p className="font-bold">Directeur Général</p>
                        <p className="text-xs opacity-80">Marc Z.</p>
                   </div>
                   <div className="w-px h-8 bg-slate-300"></div>
                   <div className="w-full h-px bg-slate-300 w-[500px]"></div>
                   <div className="flex justify-between w-[500px] mt-8">
                       {/* Employees as branches */}
                       {employees.slice(0,3).map(emp => (
                           <div key={emp.id} className="flex flex-col items-center relative">
                               <div className="absolute -top-8 w-px h-8 bg-slate-300"></div>
                               <div className={`p-3 rounded-xl border shadow-sm w-36 text-center ${darkMode ? 'bg-slate-800 border-slate-600' : 'bg-white'}`}>
                                   <img src={emp.avatar} className="w-8 h-8 rounded-full mx-auto mb-2"/>
                                   <p className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{emp.name}</p>
                                   <p className="text-[10px] text-slate-500">{emp.role}</p>
                               </div>
                           </div>
                       ))}
                   </div>
              </div>
          </div>
      )}

      {/* Contract Modal */}
      {contractModal.open && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
                  <div className="p-4 border-b flex justify-between items-center bg-slate-50 rounded-t-2xl">
                      <h3 className="font-bold text-slate-800 flex items-center gap-2"><Sparkles size={18} className="text-purple-500"/> Contrat Généré (IA)</h3>
                      <button onClick={() => setContractModal({open: false, content: ''})}><X size={20} className="text-slate-400"/></button>
                  </div>
                  <div className="p-8 overflow-y-auto prose prose-sm max-w-none">
                      <div dangerouslySetInnerHTML={{__html: contractModal.content}} />
                  </div>
                  <div className="p-4 border-t bg-slate-50 rounded-b-2xl flex justify-end">
                      <button onClick={handleDownloadPDF} className="bg-genuka-600 text-white px-4 py-2 rounded-lg hover:bg-genuka-700">Télécharger PDF</button>
                  </div>
              </div>
          </div>
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">Ajouter un employé</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-6 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                    <input 
                      type="text" 
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-genuka-500 outline-none"
                      onChange={e => setNewEmployee({...newEmployee, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-genuka-500 outline-none"
                      onChange={e => setNewEmployee({...newEmployee, email: e.target.value})}
                    />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rôle</label>
                    <select 
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-genuka-500 outline-none"
                      onChange={e => setNewEmployee({...newEmployee, role: e.target.value as EmployeeRole})}
                    >
                      {Object.values(EmployeeRole).map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Salaire</label>
                    <input 
                      type="number" 
                      className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-genuka-500 outline-none"
                      onChange={e => setNewEmployee({...newEmployee, salary: Number(e.target.value)})}
                    />
                 </div>
               </div>

               <div className="pt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                     <label className="block text-sm font-medium text-slate-700">Description de poste (IA)</label>
                     <button 
                       onClick={handleGenerateDesc}
                       disabled={isGenerating}
                       className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-lg hover:bg-purple-100"
                     >
                       {isGenerating ? 'Génération...' : 'Générer avec Gemini'}
                     </button>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600 min-h-[100px] whitespace-pre-wrap">
                    {generatedDesc || 'Cliquez sur générer pour obtenir une ébauche de fiche de poste...'}
                  </div>
               </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg">Annuler</button>
              <button onClick={handleAdd} className="px-4 py-2 bg-genuka-600 text-white rounded-lg hover:bg-genuka-700">Créer l'employé</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;