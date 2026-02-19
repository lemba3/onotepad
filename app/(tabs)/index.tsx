import { NoteEditor, NoteList } from "@/components/note-editor";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useNotesStorage, type Note } from "@/hooks/use-notes-storage";
import { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const { notes, isLoading, addNote, updateNote, deleteNote } =
    useNotesStorage();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleAddNote = () => {
    addNote();
  };

  const handleSaveNote = (title: string, content: string) => {
    if (selectedNote) {
      updateNote(selectedNote.id, title, content);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.container}>
          <ThemedText>Loading notes...</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  if (selectedNote) {
    return (
      <SafeAreaView style={styles.container}>
        <NoteEditor
          note={selectedNote}
          onSave={handleSaveNote}
          onClose={() => setSelectedNote(null)}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Onotepad
          </ThemedText>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.tint }]}
            onPress={handleAddNote}
          >
            <ThemedText style={styles.addButtonText}>+ New</ThemedText>
          </TouchableOpacity>
        </ThemedView>
        <NoteList
          notes={notes}
          onSelectNote={setSelectedNote}
          onDeleteNote={deleteNote}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
});
