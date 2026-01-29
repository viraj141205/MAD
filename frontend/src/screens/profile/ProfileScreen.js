import React, { useContext, useState, useEffect } from 'react';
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

export default function ProfileScreen({ navigation }) {
  const { state, logout } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Fetch user stats
    const loadStats = async () => {
      try {
        // TODO: Fetch from API
        setStats({
          totalSubmissions: 12,
          successRate: 85,
          joinDate: '2024-01-10',
          level: 'Intermediate',
        });
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    };

    loadStats();
  }, []);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={48} color={theme.colors.primary} />
        </View>
        <Text style={styles.username}>{state.user?.username}</Text>
        <Text style={styles.email}>{state.user?.email}</Text>
      </View>

      <View style={styles.content}>
        {stats && (
          <Card>
            <Text style={styles.sectionTitle}>Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total Submissions</Text>
                <Text style={styles.statValue}>{stats.totalSubmissions}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Success Rate</Text>
                <Text style={styles.statValue}>{stats.successRate}%</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Level</Text>
                <Text style={styles.statValue}>{stats.level}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Join Date</Text>
                <Text style={styles.statValue}>
                  {new Date(stats.joinDate).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </Card>
        )}

        <Card>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Settings')}
          >
            <MaterialIcons
              name="settings"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.menuText}>Settings</Text>
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialIcons
              name="help-outline"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.menuText}>Help & Support</Text>
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialIcons
              name="info-outline"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.menuText}>About</Text>
            <MaterialIcons
              name="chevron-right"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        </Card>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <MaterialIcons name="logout" size={20} color="#FFF" />
              <Text style={styles.logoutText}>Logout</Text>
            </>
          )}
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
  profileHeader: {
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  username: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: '#FFF',
    marginBottom: theme.spacing.sm,
  },
  email: {
    fontSize: theme.typography.fontSize.md,
    color: 'rgba(255, 255, 255, 0.7)',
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    marginBottom: theme.spacing.lg,
  },
  statLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  menuText: {
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    flex: 1,
    marginLeft: theme.spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    backgroundColor: theme.colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginTop: theme.spacing.xl,
  },
  logoutText: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    color: '#FFF',
    marginLeft: theme.spacing.lg,
  },
});
