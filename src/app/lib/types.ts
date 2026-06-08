export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  notes?: string;
  rate?: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  totalBilled: number;
  activeProjects: number;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

export interface Invoice {
  id: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  clientAddress: string;
  number: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  currency: string;
  issueDate: string;
  dueDate: string;
  notes?: string;
  status: InvoiceStatus;
  paidDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = "active" | "paused" | "completed" | "cancelled";

export interface Task {
  id: string;
  name: string;
  completed: boolean;
  estimatedHours?: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  clientId: string;
  clientName: string;
  currency: string;
  status: ProjectStatus;
  budget?: number;
  hourlyRate?: number;
  deadline?: string;
  tasks: Task[];
  totalEarned: number;
  totalHours: number;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntry {
  id: string;
  projectId: string;
  projectName: string;
  clientName: string;
  description: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  billable: boolean;
  rate?: number;
  createdAt: string;
}

export type ExpenseCategory =
  | "software" | "hardware" | "office" | "travel" | "food"
  | "education" | "marketing" | "utilities" | "healthcare"
  | "taxes" | "other";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  notes?: string;
  taxDeductible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  fullName: string;
  email: string;
  companyName: string;
  businessAddress: string;
  currency: string;
  taxRate: number;
  defaultHourlyRate: number;
  aiEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface AppState {
  clients: Client[];
  invoices: Invoice[];
  projects: Project[];
  timeEntries: TimeEntry[];
  expenses: Expense[];
  settings: Settings;
}

export type AppAction =
  | { type: "ADD_CLIENT"; payload: Client }
  | { type: "UPDATE_CLIENT"; payload: Client }
  | { type: "DELETE_CLIENT"; payload: string }
  | { type: "ADD_INVOICE"; payload: Invoice }
  | { type: "UPDATE_INVOICE"; payload: Invoice }
  | { type: "DELETE_INVOICE"; payload: string }
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "UPDATE_PROJECT"; payload: Project }
  | { type: "DELETE_PROJECT"; payload: string }
  | { type: "ADD_TIME_ENTRY"; payload: TimeEntry }
  | { type: "DELETE_TIME_ENTRY"; payload: string }
  | { type: "ADD_EXPENSE"; payload: Expense }
  | { type: "UPDATE_EXPENSE"; payload: Expense }
  | { type: "DELETE_EXPENSE"; payload: string }
  | { type: "UPDATE_SETTINGS"; payload: Partial<Settings> }
  | { type: "RESET_DATA" }
  | { type: "LOAD_STATE"; payload: AppState };

export interface Insight {
  id: string;
  type: "warning" | "opportunity" | "tip" | "achievement";
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  action?: string;
}

export interface DashboardStats {
  monthlyRevenue: number;
  revenueChange: number;
  activeProjects: number;
  totalClients: number;
  pendingAmount: number;
  pendingInvoices: number;
  hoursThisMonth: number;
  utilizationRate: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  profit: number;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export const CURRENCIES: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
  { code: "DKK", name: "Danish Krone", symbol: "kr" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$" },
];
