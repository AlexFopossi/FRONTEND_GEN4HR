import React, { useState } from 'react';
import { Candidate, CandidateStatus } from '../types';
import { UserPlus, Star, ChevronRight, Check, X, Mail, Briefcase } from 'lucide-react';

interface RecruitmentProps {
  candidates: Candidate[];
  setCandidates: (c: Candidate[]) => void;
  hireCandidate: (c: Candidate) => void;
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const Recruitment: React.FC<RecruitmentProps> = ({ candidates, setCandidates, hireCandidate, darkMode, showToast }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCandidate, setNewCandidate] = useState<Partial<Candidate>>({
      name: '',
      email: '',
      role: '',
      score: 0
  });

  const columns = [
    { id: CandidateStatus.NEW, label: 'Nouveaux', color: 'border-blue-500' },
    { id: CandidateStatus.INTERVIEW, label: 'Entretien', color: 'border-purple-500' },
    { id: CandidateStatus.OFFER, label: 'Offre', color: 'border-amber-500' },
    { id: CandidateStatus.HIRED, label: 'Embauché', color: 'border-emerald-500' },
  ];

  const moveCandidate = (id: string, newStatus: CandidateStatus) => {
    setCandidates(candidates.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const handleHire = (candidate: Candidate) => {
      hireCandidate(candidate);
      moveCandidate(candidate.id, CandidateStatus.HIRED);
      showToast(`${candidate.name} a été embauché avec succès !`, 'success');
  };

  const handleAddCandidate = () => {
      if (newCandidate.name && newCandidate.email && newCandidate.role) {
          const candidate: Candidate = {
              id: `c-${Date.now()}`,
              name: newCandidate.name,
              email: newCandidate.email,
              role: newCandidate.role,
              score: Math.floor(Math.random() * 30) + 70, // Random score for AI simulation
              status: CandidateStatus.NEW,
              appliedDate: new Date().toISOString().split('T')[0]
          };
          setCandidates([...candidates, candidate]);
          setIsModalOpen(false);
          setNewCandidate({ name: '', email: '', role: '', score: 0 });
          showToast('Candidat ajouté au pipeline', 'success');
      } else {
          showToast('Veuillez remplir tous les champs', 'error');
      }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Recrutement (ATS)</h2>
          <p className="text-slate-500 text-sm">Suivez vos candidats et transformez-les en employés</p>
        </div>
        <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-genuka-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-genuka-700 transition-colors shadow-lg shadow-genuka-500/30"
        >
          <UserPlus size={18} />
          <span>Ajouter Candidat</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full overflow-hidden">
        {columns.map(col => (
          <div key={col.id} className={`flex flex-col h-full rounded-2xl p-4 border-t-4 ${col.color} ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
            <h3 className={`font-bold mb-4 flex justify-between ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              {col.label}
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{candidates.filter(c => c.status === col.id).length}</span>
            </h3>
            
            <div className="space-y-3 overflow-y-auto flex-1 pr-1">
              {candidates.filter(c => c.status === col.id).map(candidate => (
                <div key={candidate.id} className={`p-4 rounded-xl shadow-sm border transition-all ${darkMode ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-white border-white hover:shadow-md'}`}>
                   <div className="flex justify-between items-start mb-2">
                     <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{candidate.name}</h4>
                     <span className="flex items-center gap-1 text-xs text-amber-500 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">
                        <Star size={10} fill="currentColor" /> {candidate.score}%
                     </span>
                   </div>
                   <p className="text-xs text-slate-500 mb-3">{candidate.role}</p>
                   
                   <div className="flex justify-end gap-2 pt-2 border-t border-slate-500/10">
                      {col.id === CandidateStatus.NEW && (
                         <button onClick={() => moveCandidate(candidate.id, CandidateStatus.INTERVIEW)} className="text-xs text-blue-500 hover:underline">Entretien &rarr;</button>
                      )}
                      {col.id === CandidateStatus.INTERVIEW && (
                         <button onClick={() => moveCandidate(candidate.id, CandidateStatus.OFFER)} className="text-xs text-purple-500 hover:underline">Offre &rarr;</button>
                      )}
                      {col.id === CandidateStatus.OFFER && (
                         <button onClick={() => handleHire(candidate)} className="flex items-center gap-1 text-xs bg-emerald-500 text-white px-2 py-1 rounded hover:bg-emerald-600 transition-colors">
                             <Check size={12}/> Embaucher
                         </button>
                      )}
                      {col.id === CandidateStatus.HIRED && (
                         <span className="text-xs text-emerald-500 font-medium">Employé</span>
                      )}
                   </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add Candidate Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`rounded-2xl shadow-2xl w-full max-w-md p-6 ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Nouveau Candidat</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
            </div>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 opacity-70">Nom complet</label>
                    <input 
                        type="text" 
                        value={newCandidate.name}
                        onChange={e => setNewCandidate({...newCandidate, name: e.target.value})}
                        className={`w-full p-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-genuka-500 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                        placeholder="Ex: Jean Dupont"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 opacity-70">Email</label>
                    <input 
                        type="email" 
                        value={newCandidate.email}
                        onChange={e => setNewCandidate({...newCandidate, email: e.target.value})}
                        className={`w-full p-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-genuka-500 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                        placeholder="jean@example.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1 opacity-70">Poste visé</label>
                    <input 
                        type="text" 
                        value={newCandidate.role}
                        onChange={e => setNewCandidate({...newCandidate, role: e.target.value})}
                        className={`w-full p-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-genuka-500 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                        placeholder="Ex: Développeur Angular"
                    />
                </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg opacity-70 hover:bg-slate-100 hover:text-slate-900 transition-colors">Annuler</button>
                <button onClick={handleAddCandidate} className="px-4 py-2 bg-genuka-600 text-white rounded-lg hover:bg-genuka-700">Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recruitment;