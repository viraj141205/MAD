import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../context/AuthContext';
import { theme } from '../../config/theme';
import Card from '../../components/common/Card';

export default function DashboardScreen({ navigation }) {
  const { state } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard stats
    const loadStats = async () => {
      try {
        // TODO: Fetch stats from API
        setStats({
          submissionsCount: 12,
          analysisCount: 12,
          averageScore: 85,
          totalTime: '4h 30m',
        });
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome, {state.user?.username}!</Text>
        <Text style={styles.date}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <MaterialIcons 
            name="assignment" 
            size={24} 
            color={theme.colors.primary} 
          />
          <Text style={styles.statValue}>{stats?.submissionsCount || 0}</Text>
          <Text style={styles.statLabel}>Submissions</Text>
        </Card>

        <Card style={styles.statCard}>
          <MaterialIcons 
            name="analytics" 
            size={24} 
            color={theme.colors.success} 
          />
          <Text style={styles.statValue}>{stats?.analysisCount || 0}</Text>
          <Text style={styles.statLabel}>Analyses</Text>
        </Card>

        <Card style={styles.statCard}>
          <MaterialIcons 
            name="trending-up" 
            size={24} 
            color={theme.colors.warning} 
          />
          <Text style={styles.statValue}>{stats?.averageScore || 0}%</Text>
          <Text style={styles.statLabel}>Avg Score</Text>
        </Card>

        <Card style={styles.statCard}>
          <MaterialIcons 
            name="schedule" 
            size={24} 
            color={theme.colors.secondary} 
          />
          <Text style={styles.statValue}>{stats?.totalTime}</Text>
          <Text style={styles.statLabel}>Total Time</Text>
        </Card>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('Code')}
        >
          <MaterialIcons 
            name="add-circle-outline" 
            size={20} 
            color={theme.colors.primary} 
          />
          <Text style={styles.actionText}>Submit New Code</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('History')}
        >
          <MaterialIcons 
            name="history" 
            size={20} 
            color={theme.colors.primary} 
          />
          <Text style={styles.actionText}>View History</Text>
        </TouchableOpacity>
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
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  greeting: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: '#FFF',
    marginBottom: theme.spacing.sm,
  },
  date: {
    fontSize: theme.typography.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  statValue: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
  quickActions: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  actionText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeight.semibold,
    marginLeft: theme.spacing.lg,
  },
});
