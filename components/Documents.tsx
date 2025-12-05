import React, { useRef } from 'react';
import { Document } from '../types';
import { FileText, Download, Upload, Trash2, Folder } from 'lucide-react';

interface DocumentsProps {
  documents: Document[];
  setDocuments: (docs: Document[]) => void;
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const Documents: React.FC<DocumentsProps> = ({ documents, setDocuments, darkMode, showToast }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const newDoc: Document = {
              id: `d-${Date.now()}`,
              title: file.name,
              type: file.type.includes('pdf') ? 'PDF' : 'DOC',
              category: 'Contract', // Default for demo
              date: new Date().toISOString().split('T')[0],
              size: `${(file.size / 1024 / 1024).toFixed(2)} MB`
          };
          setDocuments([newDoc, ...documents]);
          showToast(`Fichier "${file.name}" ajouté avec succès`, 'success');
          // Reset input
          e.target.value = '';
      }
  };

  const handleDelete = (id: string) => {
      if (window.confirm("Êtes-vous sûr de vouloir supprimer ce document ?")) {
          setDocuments(documents.filter(d => d.id !== id));
          showToast("Document supprimé", 'success');
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Documents (GED)</h2>
          <p className="text-slate-500 text-sm">Gérez les contrats et fichiers administratifs</p>
        </div>
        <div>
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
            />
            <button 
                onClick={() => fileInputRef.current?.click()} 
                className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
            >
                <Upload size={18} />
                <span>Uploader</span>
            </button>
        </div>
      </div>

      {/* Folders */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {['Contrats', 'Fiches de Paie', 'Politiques', 'CVs'].map((folder) => (
             <div key={folder} onClick={() => showToast(`Dossier ${folder} ouvert`, "success")} className={`p-4 rounded-xl border flex items-center gap-3 cursor-pointer transition-all hover:scale-105 ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-100 hover:shadow-md'}`}>
                 <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                     <Folder size={24} />
                 </div>
                 <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-700'}`}>{folder}</span>
             </div>
         ))}
      </div>

      <h3 className={`text-lg font-bold mt-8 mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Fichiers Récents</h3>
      
      <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
         {documents.length === 0 ? (
             <div className="p-8 text-center text-slate-500">Aucun document. Cliquez sur Uploader pour commencer.</div>
         ) : (
             <table className="w-full text-left">
                <thead className={`border-b ${darkMode ? 'border-slate-700 bg-slate-750' : 'border-slate-100 bg-slate-50'}`}>
                    <tr>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Nom</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Catégorie</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase">Taille</th>
                        <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className={`divide-y ${darkMode ? 'divide-slate-700' : 'divide-slate-100'}`}>
                    {documents.map(doc => (
                        <tr key={doc.id} className={`transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-50'}`}>
                            <td className="p-4 flex items-center gap-3">
                                <FileText size={20} className="text-slate-400" />
                                <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>{doc.title}</span>
                            </td>
                            <td className="p-4">
                                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">{doc.category}</span>
                            </td>
                            <td className="p-4 text-sm text-slate-500">{doc.date}</td>
                            <td className="p-4 text-sm text-slate-500">{doc.size}</td>
                            <td className="p-4 flex justify-end gap-2">
                                <button onClick={() => showToast("Téléchargement lancé...", "success")} className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Download size={18}/></button>
                                <button onClick={() => handleDelete(doc.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18}/></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
         )}
      </div>
    </div>
  );
};

export default Documents;