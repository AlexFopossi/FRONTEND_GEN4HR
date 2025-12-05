import React from 'react';
import { Employee, Absence } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

interface ReportsProps {
  employees: Employee[];
  absences: Absence[];
  darkMode: boolean;
}

const Reports: React.FC<ReportsProps> = ({ employees, absences, darkMode }) => {

  const roleData = employees.reduce((acc: any, curr) => {
      const existing = acc.find((a: any) => a.name === curr.role);
      if (existing) existing.value++;
      else acc.push({ name: curr.role, value: 1 });
      return acc;
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  // Mock trend data
  const trendData = [
      { month: 'Jan', headcount: 12 },
      { month: 'Fév', headcount: 14 },
      { month: 'Mar', headcount: 13 },
      { month: 'Avr', headcount: 15 },
      { month: 'Mai', headcount: employees.length }
  ];

  return (
    <div className="space-y-6">
       <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Rapports & Statistiques</h2>
          <p className="text-slate-500 text-sm">Analysez la santé de votre entreprise</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className={`p-6 rounded-2xl border shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                <h3 className={`font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Répartition par Rôle</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={roleData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label>
                                {roleData.map((entry: any, index: number) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className={`p-6 rounded-2xl border shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
                <h3 className={`font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Croissance des Effectifs</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#334155" : "#f1f5f9"} />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Area type="monotone" dataKey="headcount" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Reports;