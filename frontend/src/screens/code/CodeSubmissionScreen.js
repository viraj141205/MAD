import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
} from 'react-native';
import { theme } from '../../config/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

export default function CodeSubmissionScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!code.trim()) {
      newErrors.code = 'Code is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // TODO: Call API to submit code
      console.log({ title, code, language, description });
      // Navigate to results
      navigation.navigate('AnalysisResult');
    } catch (error) {
      setErrors({ submit: error.message || 'Submission failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card style={styles.card}>
        <Text style={styles.title}>Submit Code for Analysis</Text>
        <Text style={styles.subtitle}>
          Paste your code and get instant feedback
        </Text>

        <View style={styles.form}>
          <Input
            label="Title"
            placeholder="Enter a title for your code"
            value={title}
            onChangeText={setTitle}
            error={errors.title}
            editable={!loading}
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>Code</Text>
            <View style={styles.codeInput}>
              <Input
                placeholder="Paste your code here"
                value={code}
                onChangeText={setCode}
                multiline
                numberOfLines={10}
                error={errors.code}
                editable={!loading}
              />
            </View>
          </View>

          <Input
            label="Programming Language"
            placeholder="e.g., javascript, python, java"
            value={language}
            onChangeText={setLanguage}
            error={errors.language}
            editable={!loading}
          />

          <Input
            label="Description (Optional)"
            placeholder="Add any additional context"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            editable={!loading}
          />

          {errors.submit && (
            <Text style={styles.errorText}>{errors.submit}</Text>
          )}

          <Button
            title={loading ? 'Submitting...' : 'Submit for Analysis'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.button}
          />
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  card: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  form: {
    marginTop: theme.spacing.lg,
  },
  formGroup: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  codeInput: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
    minHeight: 200,
  },
  button: {
    marginTop: theme.spacing.lg,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.fontSize.sm,
    marginVertical: theme.spacing.md,
    textAlign: 'center',
  },
});
