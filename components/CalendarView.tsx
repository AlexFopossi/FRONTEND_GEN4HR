import React, { useState } from 'react';
import { Absence, Payroll, Task, Meeting } from '../types';
import { Plus, Users, Clock, MapPin } from 'lucide-react';

interface CalendarProps {
  absences: Absence[];
  payrolls: Payroll[];
  tasks: Task[];
  darkMode: boolean;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const CalendarView: React.FC<CalendarProps> = ({ absences, payrolls, tasks, darkMode, showToast }) => {
  const days = Array.from({length: 30}, (_, i) => i + 1);
  const [meetings, setMeetings] = useState<Meeting[]>([
      {id: 'm1', title: 'Daily Standup', date: '2023-11-05', time: '09:30', room: 'Salle A', participants: []}
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMeeting, setNewMeeting] = useState({title: '', date: '', time: ''});

  const getEventsForDay = (day: number) => {
      const dateStr = `2023-11-${day.toString().padStart(2, '0')}`;
      const evts = [];
      
      tasks.forEach(t => {
          if (t.dueDate === dateStr) evts.push({type: 'task', label: 'Tâche', color: 'bg-blue-500'});
      });
      absences.forEach(a => {
           if (a.startDate <= dateStr && a.endDate >= dateStr) evts.push({type: 'abs', label: 'Congé', color: 'bg-amber-500'});
      });
      meetings.forEach(m => {
          if (m.date === dateStr) evts.push({type: 'meet', label: 'Réunion', color: 'bg-purple-500'});
      })

      return evts;
  };

  const handleAddMeeting = () => {
      if (newMeeting.title && newMeeting.date) {
          setMeetings([...meetings, { ...newMeeting, id: Date.now().toString(), room: 'Salle B', participants: [] }]);
          setIsModalOpen(false);
          showToast('Réunion planifiée avec succès', 'success');
      }
  }

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Calendrier RH</h2>
            <p className="text-slate-500 text-sm">Gérez les plannings et les salles de réunion</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-genuka-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-genuka-700">
              <Plus size={18}/> Réserver Salle
          </button>
        </div>

        <div className={`p-6 rounded-2xl border shadow-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
            <div className="grid grid-cols-7 gap-2 mb-2 text-center font-bold text-slate-500 text-sm">
                <div>Lun</div><div>Mar</div><div>Mer</div><div>Jeu</div><div>Ven</div><div>Sam</div><div>Dim</div>
            </div>
            <div className="grid grid-cols-7 gap-2">
                <div className="h-24"></div><div className="h-24"></div>
                {days.map(day => {
                    const events = getEventsForDay(day);
                    return (
                        <div key={day} className={`h-24 rounded-lg p-2 border flex flex-col gap-1 overflow-hidden transition-all hover:scale-105 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-100'}`}>
                            <span className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{day}</span>
                            {events.map((evt, i) => (
                                <div key={i} className={`h-1.5 w-full rounded-full ${evt.color}`} title={evt.label}></div>
                            ))}
                        </div>
                    );
                })}
            </div>
        </div>

        {isModalOpen && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                <div className={`p-6 rounded-2xl w-full max-w-md ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}>
                    <h3 className="text-xl font-bold mb-4">Réserver une réunion</h3>
                    <input type="text" placeholder="Titre" className="w-full p-2 border rounded mb-2 text-slate-900" onChange={e => setNewMeeting({...newMeeting, title: e.target.value})} />
                    <input type="date" className="w-full p-2 border rounded mb-2 text-slate-900" onChange={e => setNewMeeting({...newMeeting, date: e.target.value})} />
                    <input type="time" className="w-full p-2 border rounded mb-4 text-slate-900" onChange={e => setNewMeeting({...newMeeting, time: e.target.value})} />
                    <div className="flex justify-end gap-2">
                        <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-500">Annuler</button>
                        <button onClick={handleAddMeeting} className="px-4 py-2 bg-genuka-600 text-white rounded">Confirmer</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default CalendarView;