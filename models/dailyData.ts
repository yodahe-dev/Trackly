export interface Project {
  id: string;
  name: string;
  timeSpent: number; // in hours
  description?: string;
  notify?: boolean; // default false
  startTime?: string; // ISO string
  endTime?: string;   // ISO string
  notifyTime?: string; // ISO string
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  notify?: boolean; // default false
  startTime?: string; // ISO string
  endTime?: string;   // ISO string
  notifyTime?: string; // ISO string
  timeSpent?: number;
}


export interface Task {
  id: string;
  title: string;
  type: string; // user input, e.g., "coding", "workout"
  description?: string;
  timeSpent?: number; // in hours
  projects?: Project[];
  subTasks?: SubTask[];
  completed: boolean;
}

export interface IncomeItem {
  id: string;
  amount: number;
  source: string;
}

export interface ExpenseItem {
  id: string;
  amount: number;
  type: string;
}

export interface DailyData {
  date: string; // YYYY-MM-DD
  tasks: Task[];
  finance: {
    income: IncomeItem[];
    expenses: ExpenseItem[];
  };
}
