import { useState, useEffect } from "react";
import { DailyData, Task, Project, SubTask, IncomeItem, ExpenseItem } from "../models/dailyData";
import { saveData, loadData } from "@/utils/storage";
import { startTimer, stopTimer } from "@/utils/timer";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "DAILY_DATA";

// Hook
export const useDailyData = () => {
  const [dailyData, setDailyData] = useState<DailyData[]>([]);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    const data = await loadData<DailyData[]>(STORAGE_KEY);
    setDailyData(data || []);
  };

  const saveAllData = async (data: DailyData[]) => {
    setDailyData(data);
    await saveData(STORAGE_KEY, data);
  };

  // Get data for specific date
  const getDataByDate = (date: string): DailyData => {
    let day = dailyData.find(d => d.date === date);
    if (!day) {
      day = { date, tasks: [], finance: { income: [], expenses: [] } };
      saveAllData([...dailyData, day]);
    }
    return day;
  };

  // Add Task
  const addTask = (date: string, task: Omit<Task, "id">) => {
    const day = getDataByDate(date);
    const newTask: Task = { ...task, id: uuidv4() };
    day.tasks.push(newTask);
    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  // Update Task
  const updateTask = (date: string, taskId: string, updates: Partial<Task>) => {
    const day = getDataByDate(date);
    day.tasks = day.tasks.map(t => (t.id === taskId ? { ...t, ...updates } : t));
    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  // Remove Task
  const removeTask = (date: string, taskId: string) => {
    const day = getDataByDate(date);
    day.tasks = day.tasks.filter(t => t.id !== taskId);
    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  // Timer for Task Project/SubTask
  const startTaskTimer = (date: string, taskId: string, projectId?: string, subTaskId?: string) => {
    const day = getDataByDate(date);
    const task = day.tasks.find(t => t.id === taskId);
    if (!task) return;

    if (projectId) {
      const project = task.projects?.find(p => p.id === projectId);
      if (project) project.startTime = startTimer();
    } else if (subTaskId) {
      const subTask = task.subTasks?.find(s => s.id === subTaskId);
      if (subTask) subTask.startTime = startTimer();
    } else {
      task.timeSpent = task.timeSpent || 0;
    }

    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  const stopTaskTimer = (date: string, taskId: string, projectId?: string, subTaskId?: string) => {
    const day = getDataByDate(date);
    const task = day.tasks.find(t => t.id === taskId);
    if (!task) return;

    if (projectId) {
      const project = task.projects?.find(p => p.id === projectId);
      if (project && project.startTime) {
        const { endTime, duration } = stopTimer(project.startTime);
        project.endTime = endTime;
        project.timeSpent += duration;
      }
    } else if (subTaskId) {
      const subTask = task.subTasks?.find(s => s.id === subTaskId);
      if (subTask && subTask.startTime) {
        const { endTime, duration } = stopTimer(subTask.startTime);
        subTask.endTime = endTime;
        subTask.timeSpent = (subTask.timeSpent || 0) + duration;
      }
    } else if (task.timeSpent !== undefined) {
      task.timeSpent = task.timeSpent; // placeholder for task-level timer
    }

    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  // Add income
  const addIncome = (date: string, income: Omit<IncomeItem, "id">) => {
    const day = getDataByDate(date);
    day.finance.income.push({ ...income, id: uuidv4() });
    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  // Add expense
  const addExpense = (date: string, expense: Omit<ExpenseItem, "id">) => {
    const day = getDataByDate(date);
    day.finance.expenses.push({ ...expense, id: uuidv4() });
    saveAllData([...dailyData.filter(d => d.date !== date), day]);
  };

  return {
    dailyData,
    getDataByDate,
    addTask,
    updateTask,
    removeTask,
    startTaskTimer,
    stopTaskTimer,
    addIncome,
    addExpense,
    saveAllData,
  };
};
