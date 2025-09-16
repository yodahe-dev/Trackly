// app/tasks.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

interface Task {
  id: string;
  title: string;
  subTasks: SubTask[];
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), title: newTask, subTasks: [] },
    ]);
    setNewTask("");
  };

  const addSubTask = (taskId: string, title: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subTasks: [
                ...t.subTasks,
                { id: Date.now().toString(), title, completed: false },
              ],
            }
          : t
      )
    );
  };

  const toggleSubTask = (taskId: string, subTaskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subTasks: t.subTasks.filter((s) => s.id !== subTaskId),
            }
          : t
      )
    );
  };

  const [expandedTasks, setExpandedTasks] = useState<string[]>([]);

  const toggleExpand = (taskId: string) => {
    setExpandedTasks((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  return (
    <View className="flex-1 bg-darkBg p-4">
      {/* Input for new task */}
      <View className="flex-row mb-4">
        <TextInput
          placeholder="New task..."
          placeholderTextColor="#888"
          value={newTask}
          onChangeText={setNewTask}
          className="flex-1 bg-darkCard text-textPrimary rounded-xl px-4 py-2"
        />
        <TouchableOpacity
          onPress={addTask}
          className="ml-2 bg-primary rounded-xl items-center justify-center px-4"
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Task list */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const expanded = expandedTasks.includes(item.id);
          const [newSubTask, setNewSubTask] = useState("");

          return (
            <View className="bg-darkCard rounded-2xl p-4 mb-4">
              <View className="flex-row justify-between items-center">
                <Text className="text-textPrimary text-lg font-semibold">
                  {item.title}
                </Text>
                <View className="flex-row space-x-3">
                  <TouchableOpacity
                    onPress={() => toggleExpand(item.id)}
                    className="p-1"
                  >
                    <Ionicons
                      name={expanded ? "chevron-up" : "chevron-down"}
                      size={22}
                      color="#E5E5E5"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      if (newSubTask.trim()) {
                        addSubTask(item.id, newSubTask);
                        setNewSubTask("");
                      }
                    }}
                    className="p-1"
                  >
                    <Ionicons name="add-circle-outline" size={22} color="#E5E5E5" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Subtask input */}
              {expanded && (
                <View className="flex-row mt-3">
                  <TextInput
                    placeholder="New subtask..."
                    placeholderTextColor="#666"
                    value={newSubTask}
                    onChangeText={setNewSubTask}
                    className="flex-1 bg-darkBg text-textPrimary rounded-lg px-3 py-2"
                  />
                </View>
              )}

              {/* Subtask list */}
              {expanded &&
                item.subTasks.map((sub) => (
                  <TouchableOpacity
                    key={sub.id}
                    onPress={() => toggleSubTask(item.id, sub.id)}
                    className="flex-row items-center mt-2"
                  >
                    <Ionicons
                      name="checkbox-outline"
                      size={20}
                      color="#22C55E"
                    />
                    <Text className="ml-2 text-textSecondary">{sub.title}</Text>
                  </TouchableOpacity>
                ))}
            </View>
          );
        }}
      />
    </View>
  );
}
