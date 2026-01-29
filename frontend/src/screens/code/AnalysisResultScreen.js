import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../../config/theme';
import Card from '../../components/common/Card';
import ScoreCard from '../../components/code/ScoreCard';

export default function AnalysisResultScreen({ route, navigation }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch analysis result
    const loadResult = async () => {
      try {
        // TODO: Fetch result from API
        setResult({
          score: 85,
          quality: 'Good',
          issues: [
            { severity: 'warning', message: 'Variable not used' },
            { severity: 'info', message: 'Consider adding comments' },
          ],
          suggestions: [
            'Use more descriptive variable names',
            'Add error handling',
          ],
          executionTime: '0.23s',
          codeLength: 245,
        });
      } catch (error) {
        console.error('Error loading result:', error);
      } finally {
        setLoading(false);
      }
    };

    loadResult();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error':
        return theme.colors.error;
      case 'warning':
        return theme.colors.warning;
      default:
        return theme.colors.primary;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScoreCard score={result?.score} quality={result?.quality} />

      <View style={styles.content}>
        <Card>
          <Text style={styles.sectionTitle}>Issues Found</Text>
          {result?.issues.length > 0 ? (
            result.issues.map((issue, index) => (
              <View key={index} style={styles.issueItem}>
                <MaterialIcons
                  name="error-outline"
                  size={20}
                  color={getSeverityColor(issue.severity)}
                />
                <Text style={styles.issueText}>{issue.message}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No issues found!</Text>
          )}
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Suggestions</Text>
          {result?.suggestions.length > 0 ? (
            result.suggestions.map((suggestion, index) => (
              <View key={index} style={styles.suggestionItem}>
                <Text style={styles.suggestionDot}>•</Text>
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No suggestions.</Text>
          )}
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Metrics</Text>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Execution Time</Text>
              <Text style={styles.metricValue}>{result?.executionTime}</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Code Length</Text>
              <Text style={styles.metricValue}>{result?.codeLength} chars</Text>
            </View>
          </View>
        </Card>
      </View>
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
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  issueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  issueText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  suggestionDot: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.primary,
    marginRight: theme.spacing.md,
  },
  suggestionText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    flex: 1,
  },
  emptyText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  metricValue: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
  },
});
