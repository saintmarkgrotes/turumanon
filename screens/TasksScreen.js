import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useContext, useState } from 'react';
import { ActivityIndicator, FlatList, Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TaskContext } from '../context/TaskContext';
import { colors, sharedStyles } from '../theme';

export default function TasksScreen() {
  const { tasks, loading, addTask, toggleTask, deleteTask } = useContext(TaskContext);
  const [title, setTitle] = useState('');
  const [focused, setFocused] = useState(false);
  const cannotAdd = loading || !title.trim();

  function handleAdd() {
    if (addTask(title)) {
      setTitle('');
      Keyboard.dismiss();
    }
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={sharedStyles.screen}>
      <KeyboardAvoidingView style={sharedStyles.screen} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <FlatList
          data={tasks}
          keyExtractor={(task) => task.id}
          contentContainerStyle={sharedStyles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListHeaderComponent={
            <View>
              <Text style={sharedStyles.brand}>turumanon.</Text>
              <Text style={sharedStyles.heading} accessibilityRole="header">Hello there.</Text>
              <Text style={sharedStyles.subtitle}>Let&apos;s get things done.</Text>
              <TextInput
                style={[styles.input, focused && styles.focusedInput]}
                placeholder="What needs to be done?"
                placeholderTextColor={colors.secondary}
                accessibilityLabel="New task"
                value={title}
                onChangeText={setTitle}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                editable={!loading}
                returnKeyType="done"
                onSubmitEditing={handleAdd}
                selectionColor={colors.green}
              />
              <Pressable
                onPress={handleAdd}
                disabled={cannotAdd}
                accessibilityRole="button"
                accessibilityLabel={loading ? 'Saving task' : 'Add Task'}
                accessibilityState={{ disabled: cannotAdd, busy: loading }}
                aria-busy={loading}
                style={({ pressed }) => [styles.addButton, cannotAdd && styles.disabledButton, pressed && styles.pressed]}
              >
                {loading ? <ActivityIndicator color={colors.white} size="small" /> : <MaterialCommunityIcons name="plus" size={22} color={colors.white} />}
                <Text style={styles.addLabel} accessibilityLiveRegion="polite">{loading ? 'Saving...' : 'Add Task'}</Text>
              </Pressable>
              <View style={styles.listHeading}>
                <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Today&apos;s Tasks</Text>
                <View style={styles.countBadge}><Text style={styles.countText}>{tasks.length}</Text></View>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}><MaterialCommunityIcons name="clipboard-check-outline" size={34} color={colors.green} /></View>
              <Text style={styles.emptyTitle}>{loading ? 'A little progress is on its way.' : 'A fresh start.'}</Text>
              <Text style={styles.emptyDescription}>{loading ? 'Your task will be here in a moment.' : 'No tasks yet. Add your first one above\nand take it one thing at a time.'}</Text>
            </View>
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          renderItem={({ item }) => (
            <View style={styles.taskCard}>
              <Pressable
                onPress={() => toggleTask(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: item.completed }}
                aria-checked={item.completed}
                accessibilityLabel={item.title}
                accessibilityHint="Toggle between completed and pending"
                style={({ pressed }) => [styles.taskToggle, pressed && styles.pressed]}
              >
                <View style={[styles.checkbox, item.completed && styles.checked]}>
                  {item.completed && <MaterialCommunityIcons name="check" size={18} color={colors.white} />}
                </View>
                <Text style={[styles.taskTitle, item.completed && styles.completedTitle]}>{item.title}</Text>
              </Pressable>
              <Pressable
                onPress={() => deleteTask(item.id)}
                accessibilityRole="button"
                accessibilityLabel={`Delete task: ${item.title}`}
                style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
              >
                <MaterialCommunityIcons name="trash-can-outline" size={21} color={colors.secondary} />
              </Pressable>
            </View>
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  input: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.taskBorder, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 17, minHeight: 58, fontSize: 16, color: colors.text, marginTop: 28 },
  focusedInput: { borderColor: colors.green },
  addButton: { backgroundColor: colors.green, minHeight: 54, borderRadius: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12, padding: 14 },
  disabledButton: { opacity: 0.65 },
  pressed: { opacity: 0.65 },
  addLabel: { color: colors.white, fontSize: 16, fontWeight: '600' },
  listHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 36, marginBottom: 18 },
  countBadge: { backgroundColor: colors.sage, borderRadius: 12, minWidth: 28, paddingHorizontal: 8, paddingVertical: 4, alignItems: 'center' },
  countText: { color: colors.darkGreen, fontSize: 12, fontWeight: '600' },
  taskCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.taskBorder, borderRadius: 22, paddingHorizontal: 10, minHeight: 72 },
  taskToggle: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 20, paddingLeft: 8, minHeight: 48 },
  checkbox: { width: 24, height: 24, borderRadius: 7, borderWidth: 1.5, borderColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: colors.green },
  taskTitle: { flex: 1, color: colors.text, fontSize: 16, lineHeight: 23 },
  completedTitle: { color: colors.secondary, textDecorationLine: 'line-through' },
  deleteButton: { width: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  separator: { height: 12 },
  emptyState: { alignItems: 'center', borderRadius: 24, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.taskBorder, paddingVertical: 36, paddingHorizontal: 16 },
  emptyIcon: { width: 64, height: 64, borderRadius: 24, backgroundColor: colors.sage, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: colors.text, textAlign: 'center' },
  emptyDescription: { fontSize: 14, lineHeight: 22, color: colors.secondary, textAlign: 'center', marginTop: 8 },
});
