import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { theme } from '../../config/theme';
import Card from '../common/Card';

export default function ScoreCard({ score = 0, quality = 'Pending' }) {
  const getScoreColor = () => {
    if (score >= 80) return theme.colors.success;
    if (score >= 60) return theme.colors.warning;
    return theme.colors.error;
  };

  const getQualityLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <Card style={styles.card}>
      <View style={styles.container}>
        <View
          style={[
            styles.scoreCircle,
            { backgroundColor: getScoreColor() },
          ]}
        >
          <Text style={styles.scoreText}>{score}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.qualityLabel}>{getQualityLabel()}</Text>
          <Text style={styles.qualitySubtext}>Code Quality Assessment</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: theme.spacing.lg,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  scoreText: {
    fontSize: theme.typography.fontSize.xxxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: '#FFF',
  },
  info: {
    flex: 1,
  },
  qualityLabel: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  qualitySubtext: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
  },
});
