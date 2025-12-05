export enum EmployeeRole {
  DEV = 'Développeur',
  DESIGN = 'Designer',
  MARKETING = 'Marketing',
  HR = 'RH',
  MANAGER = 'Manager'
}

export enum TaskStatus {
  TODO = 'À faire',
  IN_PROGRESS = 'En cours',
  IN_REVIEW = 'En revue',
  DONE = 'Terminé'
}

export enum PaymentStatus {
  PENDING = 'En attente',
  PROCESSING = 'Traitement',
  PAID = 'Payé',
  FAILED = 'Échoué'
}

export enum AbsenceStatus {
  PENDING = 'En attente',
  APPROVED = 'Approuvé',
  REJECTED = 'Refusé'
}

export enum CandidateStatus {
  NEW = 'Nouveau',
  INTERVIEW = 'Entretien',
  OFFER = 'Offre',
  HIRED = 'Embauché',
  REJECTED = 'Refusé'
}

export interface Absence {
  id: string;
  employeeId: string;
  type: 'Vacances' | 'Maladie' | 'Télétravail' | 'Autre';
  startDate: string;
  endDate: string;
  status: AbsenceStatus;
  reason: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: EmployeeRole;
  salary: number;
  avatar: string;
  joinedDate: string;
  status: 'Active' | 'Inactive';
  performance: number; // 0-100
  managerId?: string; // For Org Chart
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigneeId: string;
  // status: TaskStatus;  // TODO mettre le TaskStatus dans task.ts
  status: string;
  dueDate: string; //TODO mettre en heure
  priority?: 'High' | 'Medium' | 'Low';
}

export interface Payroll {
  id: string;
  employeeId: string;
  amount: number;
  month: string;
  status: PaymentStatus;
  paymentDate?: string;
  transactionId?: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
  status: CandidateStatus;
  score: number; // AI Score 0-100
  appliedDate: string;
}

export interface Document {
  id: string;
  title: string;
  type: 'PDF' | 'DOC' | 'IMG';
  category: 'Contract' | 'Policy' | 'Payslip';
  date: string;
  size: string;
}

export interface AppSettings {
  companyName: string;
  currency: string;
  logoUrl: string;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  participants: string[];
  room: string;
}

export interface MockDataState {
  employees: Employee[];
  tasks: Task[];
  payrolls: Payroll[];
  absences: Absence[];
  notifications: Notification[];
  candidates: Candidate[];
  documents: Document[];
  settings: AppSettings;
  meetings: Meeting[];
}