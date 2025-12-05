import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');

  const onRefresh = async () => {
    setRefreshing(true);
    // Add refresh logic here
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={tintColor}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={[styles.avatar, { backgroundColor: tintColor }]}>
              <ThemedText style={styles.avatarText}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </ThemedText>
            </View>
            <View style={styles.headerInfo}>
              <ThemedText type="subtitle" style={styles.greeting}>
                Welcome back!
              </ThemedText>
              <ThemedText style={styles.userName}>{user?.name || 'User'}</ThemedText>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.logoutButton, { backgroundColor: tintColor }]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Welcome Card */}
        <View style={[styles.card, styles.welcomeCard]}>
          <View style={[styles.cardIcon, { backgroundColor: tintColor }]}>
            <Ionicons name="snow-outline" size={40} color="#fff" />
          </View>
          <ThemedText type="title" style={styles.cardTitle}>
            ST HVAC Services
          </ThemedText>
          <ThemedText style={styles.cardSubtitle}>
            Heating, Ventilation & Air Conditioning
          </ThemedText>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>25+</ThemedText>
              <ThemedText style={styles.statLabel}>Years Experience</ThemedText>
            </View>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>1000+</ThemedText>
              <ThemedText style={styles.statLabel}>Happy Clients</ThemedText>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Quick Actions
          </ThemedText>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={[styles.actionCard, { borderColor: iconColor }]}
              onPress={() => router.push('/(root)/buisness-info')}
            >
              <View style={[styles.actionIcon, { backgroundColor: tintColor }]}>
                <Ionicons name="business-outline" size={28} color="#fff" />
              </View>
              <ThemedText style={styles.actionTitle}>Business Info</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, { borderColor: iconColor }]}
            >
              <View style={[styles.actionIcon, { backgroundColor: tintColor }]}>
                <Ionicons name="clipboard-outline" size={28} color="#fff" />
              </View>
              <ThemedText style={styles.actionTitle}>Tasks</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, { borderColor: iconColor }]}
            >
              <View style={[styles.actionIcon, { backgroundColor: tintColor }]}>
                <Ionicons name="document-text-outline" size={28} color="#fff" />
              </View>
              <ThemedText style={styles.actionTitle}>Reports</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionCard, { borderColor: iconColor }]}
            >
              <View style={[styles.actionIcon, { backgroundColor: tintColor }]}>
                <Ionicons name="people-outline" size={28} color="#fff" />
              </View>
              <ThemedText style={styles.actionTitle}>Team</ThemedText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Employee Info */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Your Information
          </ThemedText>
          <View style={[styles.card, styles.infoCard]}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="mail-outline" size={20} color={iconColor} />
                <View style={styles.infoTextContainer}>
                  <ThemedText style={styles.infoLabel}>Email</ThemedText>
                  <ThemedText style={styles.infoValue}>{user?.email}</ThemedText>
                </View>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="id-card-outline" size={20} color={iconColor} />
                <View style={styles.infoTextContainer}>
                  <ThemedText style={styles.infoLabel}>Employee ID</ThemedText>
                  <ThemedText style={styles.infoValue}>{user?.employeeId}</ThemedText>
                </View>
              </View>
            </View>

            {user?.department && (
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="business-outline" size={20} color={iconColor} />
                  <View style={styles.infoTextContainer}>
                    <ThemedText style={styles.infoLabel}>Department</ThemedText>
                    <ThemedText style={styles.infoValue}>{user.department}</ThemedText>
                  </View>
                </View>
              </View>
            )}

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="shield-checkmark-outline" size={20} color={iconColor} />
                <View style={styles.infoTextContainer}>
                  <ThemedText style={styles.infoLabel}>Role</ThemedText>
                  <ThemedText style={styles.infoValue}>
                    {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Employee'}
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Recent Activity
          </ThemedText>
          <View style={[styles.card, styles.activityCard]}>
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, { backgroundColor: tintColor }]} />
              <View style={styles.activityContent}>
                <ThemedText style={styles.activityTitle}>Account Created</ThemedText>
                <ThemedText style={styles.activityTime}>Welcome to ST HVAC!</ThemedText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    marginBottom: 4,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
  },
  logoutButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 24,
    marginBottom: 24,
  },
  welcomeCard: {
    alignItems: 'center',
  },
  cardIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  cardSubtitle: {
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(128, 128, 128, 0.2)',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionCard: {
    width: '47%',
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  infoCard: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  activityCard: {
    gap: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  activityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 14,
    opacity: 0.7,
  },
});
