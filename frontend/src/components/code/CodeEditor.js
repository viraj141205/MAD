import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
} from 'react-native';
import { theme } from '../../config/theme';

export default function CodeEditor({
  code,
  onChangeCode,
  language = 'javascript',
  editable = true,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.language}>{language}</Text>
      </View>
      <TextInput
        style={styles.editor}
        value={code}
        onChangeText={onChangeCode}
        multiline
        editable={editable}
        placeholder="Paste your code here..."
        placeholderTextColor={theme.colors.textSecondary}
        scrollEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
  },
  header: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  language: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  editor: {
    minHeight: 200,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    fontSize: 12,
    fontFamily: 'Courier New',
    color: theme.colors.text,
  },
});
