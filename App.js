import { useState, useEffect } from "react";
import { Text, StyleSheet, SafeAreaView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Load todos from AsyncStorage
  useEffect(() => {
    const loadTodos = async () => {
      const storedTodos = await AsyncStorage.getItem("todos");
      if (storedTodos) setTodos(JSON.parse(storedTodos));
    };
    loadTodos();
  }, []);

  const saveTodos = async (newTodos) => {
    setTodos(newTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My ToDo App</Text>
      <TodoForm 
        todos={todos} 
        saveTodos={saveTodos} 
        editingId={editingId} 
        setEditingId={setEditingId} 
      />
      <TodoList 
        todos={todos} 
        saveTodos={saveTodos} 
        setEditingId={setEditingId} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, margin: 15,},
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
