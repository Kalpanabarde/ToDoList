import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native"; 

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [showCompleted, setShowCompleted] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadTasks();
    }
  }, [isFocused]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem("tasks");
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.log("Error loading tasks:", error);
    }
  };

  const toggleTaskStatus = async (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const filteredTasks = tasks.filter((task) =>
    showCompleted ? task.completed : !task.completed
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>
          {showCompleted ? "Completed Tasks" : "Pending Tasks"}
        </Text>
        <View style={styles.toggleRow}>
          <Text style={{ color: "#333", fontWeight: "500" }}>
            {showCompleted ? "Showing Completed" : "Showing Pending"}
          </Text>
          <Switch
            value={showCompleted}
            onValueChange={() => setShowCompleted(!showCompleted)}
          />
        </View>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.taskItem,
              item.completed ? styles.completed : styles.pending,
            ]}
            onPress={() => toggleTaskStatus(item.id)}
          >
            <Text style={styles.taskText}>{item.title}</Text>
            {item.description ? (
              <Text style={styles.taskDesc}>{item.description}</Text>
            ) : null}
            <Text style={styles.status}>
              {item.completed ? "✅ Completed" : "⏳ Pending"}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {showCompleted
              ? "No completed tasks yet."
              : "No pending tasks yet."}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8f9fa" },
  header: { marginBottom: 12 },
  heading: { fontSize: 22, fontWeight: "bold", color: "#2c3e50" },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  taskItem: {
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  completed: { backgroundColor: "#d4edda" },
  pending: { backgroundColor: "#f8d7da" },
  taskText: { fontSize: 18, fontWeight: "600" },
  taskDesc: { fontSize: 14, color: "#555" },
  status: {
    marginTop: 5,
    fontSize: 12,
    fontStyle: "italic",
    color: "#262323ff",
  },
  emptyText: { textAlign: "center", marginTop: 20, color: "#888" },
});

export default Home;
