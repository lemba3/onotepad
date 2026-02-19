import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import type { Note } from "@/hooks/use-notes-storage";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface NoteListProps {
  notes: Note[];
  onSelectNote: (note: Note) => void;
  onDeleteNote: (id: string) => void;
}

export function NoteList({ notes, onSelectNote, onDeleteNote }: NoteListProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const handleDelete = (id: string) => {
    Alert.alert("Delete Note", "Are you sure you want to delete this note?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: () => onDeleteNote(id),
        style: "destructive",
      },
    ]);
  };

  const renderNote = ({ item }: { item: Note }) => {
    const date = new Date(item.updatedAt).toLocaleDateString();
    const preview = item.content.substring(0, 50) || "(empty)";

    return (
      <TouchableOpacity
        style={[styles.noteItem, { borderBottomColor: colors.tabIconDefault }]}
        onPress={() => onSelectNote(item)}
      >
        <View style={styles.noteContent}>
          <ThemedText type="defaultSemiBold" style={styles.noteTitle}>
            {item.title || "Untitled"}
          </ThemedText>
          <ThemedText style={styles.notePreview}>{preview}</ThemedText>
          <ThemedText style={styles.noteDate}>{date}</ThemedText>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id)}
        >
          <ThemedText style={styles.deleteButtonText}>✕</ThemedText>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={notes}
      keyExtractor={(item) => item.id}
      renderItem={renderNote}
      ListEmptyComponent={
        <ThemedView style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>
            No notes yet. Create one to get started!
          </ThemedText>
        </ThemedView>
      }
    />
  );
}

interface NoteEditorProps {
  note: Note | null;
  onSave: (title: string, content: string) => void;
  onClose: () => void;
}

export function NoteEditor({ note, onSave, onClose }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSave = () => {
    onSave(title || "Untitled", content);
    onClose();
  };

  return (
    <SafeAreaView style={styles.editorContainer}>
      <ThemedView style={styles.editorContainer}>
        <View style={styles.editorHeader}>
          <TouchableOpacity onPress={onClose}>
            <ThemedText style={styles.closeButton}>← Back</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: colors.tint }]}
            onPress={handleSave}
          >
            <ThemedText style={styles.saveButtonText}>Save</ThemedText>
          </TouchableOpacity>
        </View>

        <TextInput
          style={[
            styles.titleInput,
            { color: colors.text, borderBottomColor: colors.tabIconDefault },
          ]}
          placeholder="Title"
          placeholderTextColor={colors.tabIconDefault}
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={[styles.contentInput, { color: colors.text }]}
          placeholder="Start typing..."
          placeholderTextColor={colors.tabIconDefault}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  noteItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  noteContent: {
    flex: 1,
  },
  noteTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  notePreview: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 4,
  },
  noteDate: {
    fontSize: 12,
    opacity: 0.5,
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteButtonText: {
    fontSize: 20,
    color: "#FF3B30",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    textAlign: "center",
    opacity: 0.6,
  },
  editorContainer: {
    flex: 1,
  },
  editorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  closeButton: {
    fontSize: 16,
    padding: 8,
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  titleInput: {
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  contentInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    ...Platform.select({
      web: {
        outlineWidth: 0,
      },
    }),
  },
});
