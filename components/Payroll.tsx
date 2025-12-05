import React, { useState } from 'react';
import { Payroll, Employee, PaymentStatus } from '../types';
import { CreditCard, CheckCircle, AlertCircle, Loader2, Download, FileText } from 'lucide-react';
import { analyzePayroll } from '../services/geminiService';

interface PayrollProps {
  payrolls: Payroll[];
  employees: Employee[];
  updatePayrollStatus: (id: string, status: PaymentStatus) => void;
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const PayrollComp: React.FC<PayrollProps> = ({ payrolls, employees, updatePayrollStatus, darkMode, showToast }) => {
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [analyzing, setAnalyzing] = useState(false);

  // Taramoney API Integration Simulation
  const handlePayment = async (payrollId: string, amount: number) => {
    setProcessingId(payrollId);
    
    // Simulate API Call delay
    setTimeout(() => {
        console.log(`Payment of ${amount} processed via Taramoney with Key: H1rlTVbyPfMQnJmB4Q5iYhqO`);
        updatePayrollStatus(payrollId, PaymentStatus.PAID);
        setProcessingId(null);
    }, 1500);
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    const dataSummary = payrolls.map(p => `${p.month}: ${p.amount}€ (${p.status})`).join(', ');
    const result = await analyzePayroll(dataSummary);
    setAiAnalysis(result);
    setAnalyzing(false);
    showToast("Analyse IA terminée", "success");
  };

  const getStatusColor = (status: PaymentStatus) => {
    switch(status) {
      case PaymentStatus.PAID: return 'bg-emerald-100 text-emerald-700';
      case PaymentStatus.PENDING: return 'bg-amber-100 text-amber-700';
      case PaymentStatus.PROCESSING: return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handleExport = (id: string) => {
      showToast("Bulletin de paie téléchargé (Simulation)", "success");
  }

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Gestion de la Paie</h2>
          <p className="text-slate-500 text-sm">Paiements sécurisés via Taramoney</p>
        </div>
        <button 
            onClick={handleAnalyze} 
            className="text-sm text-purple-600 bg-purple-50 px-3 py-2 rounded-lg hover:bg-purple-100 flex items-center gap-2"
        >
            <Loader2 className={analyzing ? "animate-spin" : ""} size={16} />
            {analyzing ? 'Analyse...' : 'Analyser avec Gemini'}
        </button>
      </div>

      {aiAnalysis && (
        <div className="bg-purple-50 border border-purple-100 p-4 rounded-xl text-purple-800 text-sm animate-fadeIn">
            <h4 className="font-bold mb-1 flex items-center gap-2"><CreditCard size={16}/> Insights Paie (IA)</h4>
            <p>{aiAnalysis}</p>
        </div>
      )}

      <div className={`rounded-2xl border shadow-sm overflow-hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
        <table className="w-full text-left">
          <thead className={`${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-100'} border-b`}>
            <tr>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Employé</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Période</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Montant</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Statut</th>
              <th className="p-4 text-xs font-semibold text-slate-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${darkMode ? 'divide-slate-700' : 'divide-slate-100'}`}>
            {payrolls.map((payroll) => {
              const emp = employees.find(e => e.id === payroll.employeeId);
              return (
                <tr key={payroll.id} className={`transition-colors ${darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'}`}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                        <img src={emp?.avatar} className="w-8 h-8 rounded-full" alt="" />
                        <span className={`font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{emp?.name || 'Inconnu'}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-500">{payroll.month}</td>
                  <td className={`p-4 font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{payroll.amount.toLocaleString()} €</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(payroll.status)}`}>
                      {payroll.status}
                    </span>
                  </td>
                  <td className="p-4 text-right flex items-center justify-end gap-2">
                    <button 
                        onClick={() => handleExport(payroll.id)}
                        className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-slate-600 text-slate-400' : 'hover:bg-slate-100 text-slate-400'}`}
                        title="Télécharger Bulletin"
                    >
                        <Download size={16} />
                    </button>
                    {payroll.status === PaymentStatus.PENDING && (
                        <button 
                            onClick={() => handlePayment(payroll.id, payroll.amount)}
                            disabled={!!processingId}
                            className="bg-genuka-600 hover:bg-genuka-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-genuka-500/20 disabled:opacity-50 flex items-center gap-2"
                        >
                            {processingId === payroll.id ? <Loader2 className="animate-spin" size={14}/> : <CreditCard size={14} />}
                            Payer
                        </button>
                    )}
                    {payroll.status === PaymentStatus.PAID && (
                        <span className="text-emerald-500 flex items-center gap-1 text-sm font-medium">
                            <CheckCircle size={16} /> Payé
                        </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PayrollComp;