import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../../config/theme';
import Card from '../../components/common/Card';

export default function HistoryScreen({ navigation }) {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        // TODO: Fetch history from API
        setSubmissions([
          {
            id: 1,
            title: 'User Authentication Function',
            language: 'JavaScript',
            score: 85,
            date: '2024-01-25',
          },
          {
            id: 2,
            title: 'Data Processing Algorithm',
            language: 'Python',
            score: 92,
            date: '2024-01-24',
          },
          {
            id: 3,
            title: 'API Endpoint Handler',
            language: 'JavaScript',
            score: 78,
            date: '2024-01-23',
          },
        ]);
      } catch (error) {
        console.error('Error loading history:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return theme.colors.success;
    if (score >= 60) return theme.colors.warning;
    return theme.colors.error;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Submission History</Text>
        <Text style={styles.subtitle}>
          {submissions.length} submissions
        </Text>
      </View>

      {submissions.length > 0 ? (
        <View style={styles.list}>
          {submissions.map((submission) => (
            <TouchableOpacity
              key={submission.id}
              style={styles.submissionCard}
              onPress={() => navigation.navigate('AnalysisResult')}
            >
              <View style={styles.submissionHeader}>
                <View style={styles.titleSection}>
                  <Text style={styles.submissionTitle}>{submission.title}</Text>
                  <Text style={styles.language}>{submission.language}</Text>
                </View>
                <View
                  style={[
                    styles.scoreContainer,
                    { backgroundColor: getScoreColor(submission.score) },
                  ]}
                >
                  <Text style={styles.score}>{submission.score}</Text>
                </View>
              </View>
              <Text style={styles.date}>
                <MaterialIcons name="calendar-today" size={14} />
                {' '}
                {new Date(submission.date).toLocaleDateString()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialIcons
            name="inbox"
            size={48}
            color={theme.colors.textSecondary}
          />
          <Text style={styles.emptyText}>No submissions yet</Text>
          <Text style={styles.emptySubtext}>
            Submit your first code to get started
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: '#FFF',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.md,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  list: {
    padding: theme.spacing.lg,
  },
  submissionCard: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadow.sm,
  },
  submissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  titleSection: {
    flex: 1,
    marginRight: theme.spacing.lg,
  },
  submissionTitle: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  language: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  scoreContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  score: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: '#FFF',
  },
  date: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xl * 4,
  },
  emptyText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
  },
  emptySubtext: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
});
