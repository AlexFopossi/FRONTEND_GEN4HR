import React, { useState } from 'react';
import { Absence, AbsenceStatus, Employee } from '../types';
import { CheckCircle, XCircle, Calendar, Plus, X } from 'lucide-react';

interface AbsencesProps {
  absences: Absence[];
  employees: Employee[];
  setAbsences: (abs: Absence[]) => void;
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const Absences: React.FC<AbsencesProps> = ({ absences, employees, setAbsences, darkMode, showToast }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newAbsence, setNewAbsence] = useState({
        employeeId: employees[0]?.id || '',
        type: 'Vacances',
        startDate: '',
        endDate: '',
        reason: ''
    });
    
    const handleStatusUpdate = (id: string, status: AbsenceStatus) => {
        setAbsences(absences.map(a => a.id === id ? { ...a, status } : a));
        showToast(`Statut mis à jour: ${status}`, 'success');
    };

    const handleSubmit = () => {
        if (newAbsence.employeeId && newAbsence.startDate && newAbsence.endDate) {
            const absence: Absence = {
                id: `a-${Date.now()}`,
                employeeId: newAbsence.employeeId,
                type: newAbsence.type as any,
                startDate: newAbsence.startDate,
                endDate: newAbsence.endDate,
                status: AbsenceStatus.PENDING,
                reason: newAbsence.reason || 'Non spécifié'
            };
            setAbsences([...absences, absence]);
            setIsModalOpen(false);
            setNewAbsence({ ...newAbsence, startDate: '', endDate: '', reason: '' });
            showToast('Demande de congés envoyée', 'success');
        } else {
            showToast('Veuillez remplir les dates et l\'employé', 'error');
        }
    }

    const getStatusStyle = (status: AbsenceStatus) => {
        switch(status) {
            case AbsenceStatus.APPROVED: return 'bg-emerald-100 text-emerald-700';
            case AbsenceStatus.REJECTED: return 'bg-red-100 text-red-700';
            default: return 'bg-amber-100 text-amber-700';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Congés et Absences</h2>
                    <p className="text-slate-500 text-sm">Gérez les demandes de congés de l'équipe</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-genuka-600 hover:bg-genuka-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-genuka-500/30"
                >
                  <Plus size={18} />
                  <span>Nouvelle Demande</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {absences.map(absence => {
                    const emp = employees.find(e => e.id === absence.employeeId);
                    return (
                        <div key={absence.id} className={`rounded-2xl p-6 border shadow-sm transition-all hover:shadow-md ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <img src={emp?.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                                    <div>
                                        <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{emp?.name}</h4>
                                        <span className="text-xs text-slate-500">{absence.type}</span>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusStyle(absence.status)}`}>
                                    {absence.status}
                                </span>
                            </div>
                            
                            <div className={`p-3 rounded-xl mb-4 text-sm flex items-center gap-3 ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-50 text-slate-600'}`}>
                                <Calendar size={16} />
                                <span>{absence.startDate} - {absence.endDate}</span>
                            </div>
                            <p className="text-sm text-slate-500 mb-4 italic">"{absence.reason}"</p>

                            {absence.status === AbsenceStatus.PENDING && (
                                <div className="flex gap-2 mt-2">
                                    <button 
                                        onClick={() => handleStatusUpdate(absence.id, AbsenceStatus.APPROVED)}
                                        className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle size={16}/> Approuver
                                    </button>
                                    <button 
                                        onClick={() => handleStatusUpdate(absence.id, AbsenceStatus.REJECTED)}
                                        className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                        <XCircle size={16}/> Refuser
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            
            {/* New Absence Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                     <div className={`rounded-2xl shadow-2xl p-6 w-full max-w-md ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">Déclarer une absence</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 opacity-70">Employé</label>
                                <select 
                                    className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                    value={newAbsence.employeeId}
                                    onChange={e => setNewAbsence({...newAbsence, employeeId: e.target.value})}
                                >
                                    {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 opacity-70">Type</label>
                                <select 
                                    className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                    value={newAbsence.type}
                                    onChange={e => setNewAbsence({...newAbsence, type: e.target.value})}
                                >
                                    <option value="Vacances">Vacances</option>
                                    <option value="Maladie">Maladie</option>
                                    <option value="Télétravail">Télétravail</option>
                                    <option value="Autre">Autre</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 opacity-70">Début</label>
                                    <input 
                                        type="date" 
                                        className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                        value={newAbsence.startDate}
                                        onChange={e => setNewAbsence({...newAbsence, startDate: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 opacity-70">Fin</label>
                                    <input 
                                        type="date" 
                                        className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                        value={newAbsence.endDate}
                                        onChange={e => setNewAbsence({...newAbsence, endDate: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1 opacity-70">Motif</label>
                                <textarea 
                                    className={`w-full p-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                                    rows={3}
                                    value={newAbsence.reason}
                                    onChange={e => setNewAbsence({...newAbsence, reason: e.target.value})}
                                ></textarea>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end gap-3">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg opacity-70 hover:bg-slate-100 hover:text-slate-900 transition-colors">Annuler</button>
                            <button onClick={handleSubmit} className="px-4 py-2 bg-genuka-600 text-white rounded-lg hover:bg-genuka-700">Confirmer</button>
                        </div>
                     </div>
                </div>
            )}
        </div>
    );
};

export default Absences;