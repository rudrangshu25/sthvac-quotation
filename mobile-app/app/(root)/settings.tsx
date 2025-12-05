import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface SettingsSection {
  title: string;
  items: SettingsItem[];
}

interface SettingsItem {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');
  const borderColor = useThemeColor({}, 'border') || '#e5e7eb';

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            setIsLoggingOut(true);
            try {
              await logout();
              // Navigation handled by AuthContext
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
              setIsLoggingOut(false);
            }
          },
        },
      ],
    );
  };

  const settingsSections: SettingsSection[] = [
    {
      title: 'Account',
      items: [
        {
          id: 'profile',
          label: 'Profile',
          icon: 'person-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Profile page will be available soon.');
          },
        },
        {
          id: 'business-info',
          label: 'Business Info',
          icon: 'business-outline',
          onPress: () => {
            router.push('/(root)/buisness-info');
          },
        },
        {
          id: 'subscription',
          label: 'Subscription',
          icon: 'bookmark-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Subscription page will be available soon.');
          },
        },
        {
          id: 'logout',
          label: 'Logout',
          icon: 'log-out-outline',
          onPress: handleLogout,
        },
      ],
    },
    {
      title: 'Document Settings',
      items: [
        {
          id: 'quotation-settings',
          label: 'Quotation Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Quotation settings will be available soon.');
          },
        },
        {
          id: 'invoice-settings',
          label: 'Invoice Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Invoice settings will be available soon.');
          },
        },
        {
          id: 'purchase-order-settings',
          label: 'Purchase Order Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Purchase order settings will be available soon.');
          },
        },
        {
          id: 'proforma-invoice-settings',
          label: 'Proforma Invoice Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Proforma invoice settings will be available soon.');
          },
        },
        {
          id: 'delivery-note-settings',
          label: 'Delivery Note Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Delivery note settings will be available soon.');
          },
        },
        {
          id: 'receipt-settings',
          label: 'Receipt Settings',
          icon: 'settings-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Receipt settings will be available soon.');
          },
        },
        {
          id: 'column-heading',
          label: 'Column Heading(GST, HSN, Other Charges)',
          icon: 'grid-outline',
          onPress: () => {
            Alert.alert('Coming Soon', 'Column heading settings will be available soon.');
          },
        },
      ],
    },
  ];

  const renderSettingItem = (item: SettingsItem) => {
    const isLogout = item.id === 'logout';
    const itemTextColor = isLogout ? '#ef4444' : textColor;
    const itemIconColor = isLogout ? '#ef4444' : iconColor;

    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.settingItem,
          { borderBottomColor: borderColor },
        ]}
        onPress={item.onPress}
        disabled={isLoggingOut && isLogout}
      >
        <View style={styles.settingItemLeft}>
          <Ionicons
            name={item.icon}
            size={24}
            color={itemIconColor}
            style={styles.settingIcon}
          />
          <ThemedText style={[styles.settingLabel, { color: itemTextColor }]}>
            {item.label}
          </ThemedText>
        </View>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={iconColor}
          style={{ opacity: 0.5 }}
        />
      </TouchableOpacity>
    );
  };

  const renderSection = (section: SettingsSection, index: number) => {
    return (
      <View key={section.title} style={styles.section}>
        <View style={[styles.sectionHeader, { backgroundColor: '#f3f4f6' }]}>
          <ThemedText style={styles.sectionTitle}>{section.title}</ThemedText>
        </View>
        <View style={[styles.sectionContent, { backgroundColor: '#ffffff' }]}>
          {section.items.map((item) => renderSettingItem(item))}
        </View>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: backgroundColor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Settings</ThemedText>
        <View style={styles.backButton} />
      </View>

      {/* Settings List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {settingsSections.map((section, index) => renderSection(section, index))}

        {/* Footer Info */}
        <View style={styles.footer}>
          <ThemedText style={[styles.footerText, { color: iconColor }]}>
            Support PIN : 465900
          </ThemedText>
          <ThemedText style={[styles.footerText, { color: iconColor }]}>
            App Version : 3.0.18
          </ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  section: {
    marginTop: 16,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  sectionContent: {
    paddingHorizontal: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 24,
    marginTop: 16,
  },
  footerText: {
    fontSize: 12,
  },
});
