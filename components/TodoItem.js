import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function TodoItem({ todo, todos, saveTodos, setEditingId }) {

  const deleteTodo = () => {
    Alert.alert("Delete Todo", "Are you sure?", [
      { text: "Cancel" },
      { text: "Yes", onPress: () => saveTodos(todos.filter(t => t.id !== todo.id)) }
    ]);
  };

  const toggleComplete = () => {
    const updatedTodos = todos.map(t =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    );
    saveTodos(updatedTodos);
  };

  return (
    <View style={styles.todoItem}>
      <TouchableOpacity onPress={toggleComplete}>
        <Text style={[styles.todoText, todo.completed && styles.completed]}>
          {todo.text}
        </Text>
      </TouchableOpacity>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => setEditingId(todo.id)}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={deleteTodo}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  todoItem: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10, alignItems: "center" },
  todoText: { fontSize: 18 },
  completed: { textDecorationLine: "line-through", color: "gray" },
  actions: { flexDirection: "row", gap: 10 },
  edit: { color: "orange", marginRight: 10 },
  delete: { color: "red" },
});
