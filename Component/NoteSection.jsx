import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const NotesApp = () => {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  
  useEffect(() => {
    const loadNotes = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem("notes");
        if (storedNotes) {
          setNotes(JSON.parse(storedNotes));
        }
      } catch (error) {
        console.log("Error loading notes:", error);
      }
    };
    loadNotes();
  }, []);


  const saveNotes = async (newNotes) => {
    try {
      await AsyncStorage.setItem("notes", JSON.stringify(newNotes));
    } catch (error) {
      console.log("Error saving notes:", error);
    }
  };

  
  const addNote = () => {
    if (note.trim() === "") return;
    const newNotes = [...notes, { id: Date.now().toString(), text: note }];
    setNotes(newNotes);
    saveNotes(newNotes);
    setNote("");
  };


  const deleteNote = (id) => {
    const newNotes = notes.filter((item) => item.id !== id);
    setNotes(newNotes);
    saveNotes(newNotes);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <Text style={styles.header}>📝 My Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Write your note here..."
        placeholderTextColor="#888"
        value={note}
        onChangeText={setNote}
        multiline={true}
      />

      <TouchableOpacity style={styles.button} onPress={addNote}>
        <Text style={styles.buttonText}>Add Note</Text>
      </TouchableOpacity>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>{item.text}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteNote(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB", 
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
    color: "#1F2937", 
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB", 
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    textAlignVertical: "top",
    height: 120, 
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#37920dff", 
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#c67e7eff",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  noteCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  noteText: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 8,
  },
  deleteButton: {
    alignSelf: "flex-end",
    backgroundColor: "#DC2626", 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  deleteText: {
    color: "#f2eeeeff",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default NotesApp;
