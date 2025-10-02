import { useEffect } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function TodoForm({ todos, saveTodos, editingId, setEditingId }) {
  const { control, handleSubmit, reset, formState: { errors } } = useForm();

  // Fill input when editing
  useEffect(() => {
    if (editingId) {
      const todo = todos.find(t => t.id === editingId);
      reset({ todo: todo.text });
    }
  }, [editingId]);

  const onSubmit = (data) => {
    if (editingId) {
      const updatedTodos = todos.map(todo =>
        todo.id === editingId ? { ...todo, text: data.todo } : todo
      );
      saveTodos(updatedTodos);
      setEditingId(null);
    } else {
      const newTodo = { id: Date.now().toString(), text: data.todo, completed: false };
      saveTodos([...todos, newTodo]);
    }
    reset({ todo: "" });
  };

  return (
    <View>
      <Controller
        control={control}
        rules={{ required: "Todo cannot be empty" }}
        name="todo"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Enter Todo..."
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.todo && <Text style={styles.error}>{errors.todo.message}</Text>}

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>{editingId ? "Update Todo" : "Add Todo"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 10, marginBottom: 5 },
  button: { backgroundColor: "#007bff", padding: 10, borderRadius: 5, marginBottom: 20 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  error: { color: "red", marginBottom: 10 },
});
