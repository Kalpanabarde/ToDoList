import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AddTask = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const stored = await AsyncStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  };

  const saveTasks = async (newTasks) => {
    setTasks(newTasks);
    await AsyncStorage.setItem("tasks", JSON.stringify(newTasks));
  };

  const addOrUpdateTask = async () => {
    if (!title.trim()) {
      Alert.alert("Validation Error", "Title cannot be empty!");
      return;
    }

    if (editingId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editingId
          ? { ...task, title: title.trim(), description: description.trim() }
          : task
      );
      await saveTasks(updatedTasks);
      Alert.alert("Success", "Task updated successfully!");
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        completed: false,
      };
      await saveTasks([...tasks, newTask]);
      Alert.alert("Success", "Task added successfully!");
    }

    setTitle("");
    setDescription("");
  };

  const toggleTaskStatus = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updatedTasks = tasks.filter((task) => task.id !== id);
          saveTasks(updatedTasks);
          Alert.alert("Deleted", "Task has been removed!");
        },
      },
    ]);
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(task.id);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "COMPLETED" && !task.completed) return false;
    if (filter === "PENDING" && task.completed) return false;

    const taskTitle = (task?.title || "").toLowerCase();
    const taskDescription = (task?.description || "").toLowerCase();
    const search = (searchQuery || "").toLowerCase();

    if (search && !(taskTitle.includes(search) || taskDescription.includes(search)))
      return false;

    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      {/* Search */}
      <TextInput
        style={styles.searchBox}
        placeholder="Search task..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Add/Update form */}
      <TextInput
        style={styles.input}
        placeholder="Task Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Task Description"
        value={description}
        onChangeText={setDescription}
      />
      <TouchableOpacity style={styles.addBtn} onPress={addOrUpdateTask}>
        <Text style={styles.addBtnText}>
          {editingId ? "Update Task" : "Add Task"}
        </Text>
      </TouchableOpacity>

      {/* Filters */}
      <View className="filters" style={styles.filterRow}>
        {["ALL", "PENDING", "COMPLETED"].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.activeFilterBtn]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && { color: "#fff" }]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, color: "#777" }}>
            No tasks found.
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={[styles.task, item.completed && styles.completedTask]}
          >
            <TouchableOpacity
              onPress={() => toggleTaskStatus(item.id)}
              style={{ flex: 1 }}
            >
              <Text
                style={[
                  styles.taskTitle,
                  item.completed && styles.completedText,
                ]}
              >
                {item.title}
              </Text>
              {!!item.description && (
                <Text
                  style={[
                    styles.taskDescription,
                    item.completed && styles.completedText,
                  ]}
                >
                  {item.description}
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => editTask(item)}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteTask(item.id)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#eef6ff" }, 

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#0d47a1", 
    textAlign: "center",
  },

  searchBox: {
    borderWidth: 1,
    borderColor: "#90caf9", 
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },

  addBtn: {
    backgroundColor: "#2196f3", 
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 18,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  filterRow: {
    flexDirection: "row",
    marginBottom: 12,
    justifyContent: "space-around",
  },
  filterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1976d2",
    backgroundColor: "#fff",
  },
  activeFilterBtn: {
    backgroundColor: "#1976d2", 
  },
  filterText: { color: "#1976d2", fontWeight: "bold" },

  task: {
    flexDirection: "row",
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    backgroundColor: "#ffffff",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  completedTask: { backgroundColor: "#d0f8ce" }, 

  taskTitle: { fontSize: 16, fontWeight: "bold", color: "#212121" },
  taskDescription: { fontSize: 14, color: "#555", marginTop: 4 },
  completedText: { textDecorationLine: "line-through", color: "#888" },

  actions: { flexDirection: "row", alignItems: "center", gap: 8 },

  editBtn: {
    borderWidth: 1,
    borderColor: "#ff9800",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#fff3e0",
  },
  editText: { color: "#e65100", fontWeight: "bold" },

  deleteBtn: {
    borderWidth: 1,
    borderColor: "#e53935",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#ffebee",
  },
  deleteText: { color: "#b71c1c", fontWeight: "bold" },
});


export default AddTask;
