import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';
import { TaskItem as TaskType } from '../utils/handle-api';

// TODO (Zustand): Mantenha apenas a prop 'task'. Remova 'updateMode' e 'deleteTask'
interface TaskItemProps {
  task: TaskType;
  updateMode: () => void;
  deleteTask: () => void;
}

// TODO (Zustand): Importe o useTaskStore e pegue as actions de atualizar e deletar diretamente da store
const TaskItem: React.FC<TaskItemProps> = ({ task, updateMode, deleteTask }) => {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

  return (
    <View className="mt-3 flex-row items-center justify-between rounded-lg bg-white px-5 py-4 shadow-md shadow-black/20 [elevation:3]">
      <View className="mr-3 flex-1">
        <Text className={`text-base text-black ${task.completed ? 'text-gray-400 line-through' : ''}`}>
          {task.text}
        </Text>
        {task.dueDate && (
          <Text className={`mt-1 text-xs font-bold ${isOverdue ? 'text-red-600' : 'text-green-600'}`}>
            Até: {new Date(task.dueDate).toLocaleDateString()}
          </Text>
        )}
      </View>
      <View className="flex-row gap-4">
        <TouchableOpacity onPress={updateMode} accessibilityRole="button">
          <Feather name="edit" size={20} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteTask} accessibilityRole="button">
          <AntDesign name="delete" size={20} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TaskItem;
