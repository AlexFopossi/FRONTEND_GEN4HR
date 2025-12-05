import { Employee, EmployeeRole, Task, TaskStatus, Payroll, PaymentStatus, Absence, AbsenceStatus, Notification, Candidate, CandidateStatus, Document, AppSettings } from '../types';

export const initialEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    email: 'sophie.m@genuka.com',
    role: EmployeeRole.HR,
    salary: 250000,
    avatar: 'https://picsum.photos/150/150?random=1',
    joinedDate: '2023-01-15',
    status: 'Active',
    performance: 92
  },
  {
    id: '2',
    name: 'Thomas Dubois',
    email: 'thomas.d@genuka.com',
    role: EmployeeRole.DEV,
    salary: 300000,
    avatar: 'https://picsum.photos/150/150?random=2',
    joinedDate: '2023-03-10',
    status: 'Active',
    performance: 88
  },
  {
    id: '3',
    name: 'Amine Diallo',
    email: 'amine.d@genuka.com',
    role: EmployeeRole.DESIGN,
    salary: 200000,
    avatar: 'https://picsum.photos/150/150?random=3',
    joinedDate: '2023-06-22',
    status: 'Inactive',
    performance: 95
  },
  {
    id: '4',
    name: 'Julie Lefevre',
    email: 'julie.l@genuka.com',
    role: EmployeeRole.MARKETING,
    salary: 120000,
    avatar: 'https://picsum.photos/150/150?random=4',
    joinedDate: '2023-11-01',
    status: 'Active',
    performance: 75
  }
];

export const initialTasks: Task[] = [
  {
    id: '101',
    title: 'Préparer les contrats',
    description: 'Finaliser les contrats pour les nouveaux stagiaires.',
    assigneeId: '1',
    status: TaskStatus.IN_PROGRESS,
    dueDate: '2023-11-20',
    priority: 'High'
  },
  {
    id: '102',
    title: 'Refonte Home Page',
    description: 'Implémenter le nouveau design validé.',
    assigneeId: '2',
    status: TaskStatus.TODO,
    dueDate: '2023-11-25',
    priority: 'Medium'
  },
  {
    id: '103',
    title: 'Campagne Noël',
    description: 'Préparer les visuels pour la campagne de fin d\'année.',
    assigneeId: '3',
    status: TaskStatus.DONE,
    dueDate: '2023-11-10',
    priority: 'Medium'
  }
];

export const initialPayrolls: Payroll[] = [
  {
    id: 'p-001',
    employeeId: '1',
    amount: 4500,
    month: 'Octobre 2023',
    status: PaymentStatus.PAID,
    paymentDate: '2023-10-28',
    transactionId: 'TXN-88293'
  },
  {
    id: 'p-002',
    employeeId: '2',
    amount: 5200,
    month: 'Novembre 2023',
    status: PaymentStatus.PENDING
  },
  {
    id: 'p-003',
    employeeId: '3',
    amount: 4800,
    month: 'Novembre 2023',
    status: PaymentStatus.PENDING
  },
  {
    id: 'p-004',
    employeeId: '4',
    amount: 4200,
    month: 'Novembre 2023',
    status: PaymentStatus.PENDING
  }
];

export const initialAbsences: Absence[] = [
  {
    id: 'a-1',
    employeeId: '3',
    type: 'Vacances',
    startDate: '2023-11-15',
    endDate: '2023-11-22',
    status: AbsenceStatus.APPROVED,
    reason: 'Congés annuels'
  },
  {
    id: 'a-2',
    employeeId: '2',
    type: 'Maladie',
    startDate: '2023-11-10',
    endDate: '2023-11-11',
    status: AbsenceStatus.PENDING,
    reason: 'Grippe'
  }
];

export const initialNotifications: Notification[] = [
  {
    id: 'n-1',
    title: 'Nouveau virement',
    message: 'Le paiement de Sophie Martin a été effectué avec succès.',
    date: 'Il y a 2 min',
    read: false,
    type: 'success'
  },
  {
    id: 'n-2',
    title: 'Demande de congés',
    message: 'Thomas Dubois a soumis une nouvelle demande.',
    date: 'Il y a 1h',
    read: false,
    type: 'info'
  },
  {
    id: 'n-3',
    title: 'Rappel Tâche',
    message: 'La refonte Home Page est due dans 2 jours.',
    date: 'Hier',
    read: true,
    type: 'warning'
  }
];

export const initialCandidates: Candidate[] = [
  {
    id: 'c-1',
    name: 'Lucas Bernard',
    email: 'lucas.b@email.com',
    role: 'Frontend Dev',
    status: CandidateStatus.NEW,
    score: 85,
    appliedDate: '2023-11-01'
  },
  {
    id: 'c-2',
    name: 'Emma Petit',
    email: 'emma.p@email.com',
    role: 'UX Designer',
    status: CandidateStatus.INTERVIEW,
    score: 92,
    appliedDate: '2023-10-28'
  },
  {
    id: 'c-3',
    name: 'Karim Benzema',
    email: 'kb9@email.com',
    role: 'Product Manager',
    status: CandidateStatus.OFFER,
    score: 98,
    appliedDate: '2023-10-15'
  }
];

export const initialDocuments: Document[] = [
  {
    id: 'd-1',
    title: 'Politique Confidentialité.pdf',
    type: 'PDF',
    category: 'Policy',
    date: '2023-01-01',
    size: '2.4 MB'
  },
  {
    id: 'd-2',
    title: 'Contrat Modèle CDI.doc',
    type: 'DOC',
    category: 'Contract',
    date: '2023-05-12',
    size: '1.1 MB'
  },
  {
    id: 'd-3',
    title: 'Charte Informatique.pdf',
    type: 'PDF',
    category: 'Policy',
    date: '2023-02-20',
    size: '3.5 MB'
  }
];

export const initialSettings: AppSettings = {
  companyName: 'Genuka',
  currency: 'EUR',
  logoUrl: ''
};