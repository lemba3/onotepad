import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'onotepad_notes';

export function useNotesStorage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load notes from storage
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = useCallback(async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setNotes(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveNotes = useCallback(async (notesToSave: Note[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notesToSave));
      setNotes(notesToSave);
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  }, []);

  const addNote = useCallback(
    (title: string = 'New Note', content: string = '') => {
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        content,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const updatedNotes = [newNote, ...notes];
      saveNotes(updatedNotes);
      return newNote;
    },
    [notes, saveNotes]
  );

  const updateNote = useCallback(
    (id: string, title: string, content: string) => {
      const updatedNotes = notes.map((note) =>
        note.id === id ? { ...note, title, content, updatedAt: Date.now() } : note
      );
      saveNotes(updatedNotes);
    },
    [notes, saveNotes]
  );

  const deleteNote = useCallback(
    (id: string) => {
      const updatedNotes = notes.filter((note) => note.id !== id);
      saveNotes(updatedNotes);
    },
    [notes, saveNotes]
  );

  return {
    notes,
    isLoading,
    addNote,
    updateNote,
    deleteNote,
    loadNotes,
  };
}
