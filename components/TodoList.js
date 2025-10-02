import { FlatList } from "react-native";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, saveTodos, setEditingId }) {
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem 
          todo={item} 
          todos={todos} 
          saveTodos={saveTodos} 
          setEditingId={setEditingId} 
        />
      )}
    />
  );
}
