import React, { useState } from 'react';
import { AppSettings } from '../types';
import { Save, RefreshCw } from 'lucide-react';

interface SettingsProps {
  settings: AppSettings;
  setSettings: (s: AppSettings) => void;
  resetData: () => void;
  darkMode: boolean;
}

const SettingsComp: React.FC<SettingsProps> = ({ settings, setSettings, resetData, darkMode }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    setSettings(localSettings);
    // Trigger toast in parent
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
       <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Paramètres</h2>
          <p className="text-slate-500 text-sm">Configurez l'application pour votre entreprise</p>
        </div>

        <div className={`p-8 rounded-2xl border shadow-sm space-y-6 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Général</h3>
            
            <div className="grid grid-cols-1 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-500 mb-1">Nom de l'entreprise</label>
                    <input 
                        type="text" 
                        value={localSettings.companyName}
                        onChange={(e) => setLocalSettings({...localSettings, companyName: e.target.value})}
                        className={`w-full p-2 rounded-lg border focus:ring-2 focus:ring-genuka-500 outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-200'}`}
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-500 mb-1">Devise</label>
                    <select 
                        value={localSettings.currency}
                        onChange={(e) => setLocalSettings({...localSettings, currency: e.target.value})}
                        className={`w-full p-2 rounded-lg border focus:ring-2 focus:ring-genuka-500 outline-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-200'}`}
                    >
                        <option value="EUR">EUR (XAF)</option>
                        <option value="USD">USD ($)</option>
                        <option value="XAF">XAF (CFA)</option>
                    </select>
                </div>
            </div>

            <button 
                onClick={handleSave}
                className="bg-genuka-600 text-white px-4 py-2 rounded-lg hover:bg-genuka-700 transition-colors flex items-center gap-2"
            >
                <Save size={18} /> Enregistrer
            </button>
        </div>

        <div className={`p-8 rounded-2xl border border-red-100 bg-red-50 space-y-4`}>
             <h3 className="text-lg font-bold text-red-800">Zone de Danger</h3>
             <p className="text-sm text-red-600">Utile pour les démos : réinitialise toutes les données à leur état d'origine.</p>
             <button 
                onClick={resetData}
                className="bg-white border border-red-200 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2"
            >
                <RefreshCw size={18} /> Réinitialiser les données de démo
            </button>
        </div>
    </div>
  );
};

export default SettingsComp;