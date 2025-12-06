import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [countryCode] = useState('+91');

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');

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
            try {
              await logout();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ],
    );
  };

  const handleSaveChanges = () => {
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleChangePassword = () => {
    Alert.alert('Coming Soon', 'Change password feature will be available soon.');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Coming Soon', 'Delete account feature will be available soon.');
          },
        },
      ],
    );
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#ffffff' }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000000" />
        </TouchableOpacity>
        <ThemedText style={[styles.headerTitle, { color: '#000000' }]}>
          Profile
        </ThemedText>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <ThemedText style={[styles.logoutButtonText, { color: '#000000' }]}>
            LOGOUT
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <View style={styles.dummyAvatar}>
              <View style={styles.avatarHead} />
              <View style={styles.avatarBody} />
            </View>
          </View>
          <TouchableOpacity onPress={() => Alert.alert('Coming Soon', 'Edit profile photo feature will be available soon.')}>
            <ThemedText style={[styles.editText, { color: '#3b82f6' }]}>
              Edit
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Name Field */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { color: textColor, backgroundColor: '#f3f4f6' }]}
            value={name}
            onChangeText={setName}
            placeholder="Full Name"
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Email Field */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { color: '#9ca3af', backgroundColor: '#f3f4f6' }]}
            value={email}
            editable={false}
            placeholder="Email"
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Mobile Number Field */}
        <View style={styles.phoneContainer}>
          <View style={styles.countryCodeContainer}>
            <Image
              source={{ uri: 'https://flagcdn.com/w40/in.png' }}
              style={styles.flagIcon}
            />
            <ThemedText style={[styles.countryCode, { color: textColor }]}>
              {countryCode}
            </ThemedText>
            <Ionicons name="chevron-down" size={16} color={textColor} />
          </View>
          <View style={styles.phoneInputWrapper}>
            <ThemedText style={[styles.phoneLabel, { color: '#6b7280' }]}>
              Mobile
            </ThemedText>
            <TextInput
              style={[styles.phoneInput, { color: textColor }]}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Phone Number"
              placeholderTextColor="#9ca3af"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Change Password */}
        <TouchableOpacity
          style={[styles.optionButton, { backgroundColor: '#f3f4f6' }]}
          onPress={handleChangePassword}
        >
          <View style={styles.optionLeft}>
            <Ionicons name="key" size={24} color={textColor} />
            <ThemedText style={[styles.optionText, { color: textColor }]}>
              Change Password
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>

        {/* Delete Account */}
        <TouchableOpacity
          style={[styles.optionButton, { backgroundColor: '#f3f4f6' }]}
          onPress={handleDeleteAccount}
        >
          <View style={styles.optionLeft}>
            <Ionicons name="person-remove" size={24} color={textColor} />
            <ThemedText style={[styles.optionText, { color: textColor }]}>
              Delete account
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </ScrollView>

      {/* Save Changes Button */}
      <View style={styles.saveButtonContainer}>
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: '#1f2937' }]}
          onPress={handleSaveChanges}
        >
          <ThemedText style={[styles.saveButtonText, { color: '#ffffff' }]}>
            Save changes
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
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
  logoutButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  avatarCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FDB022',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 16,
  },
  dummyAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarHead: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4a5568',
    marginTop: 25,
  },
  avatarBody: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4a5568',
    marginTop: 5,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  editText: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  phoneContainer: {
    flexDirection: 'row',
    marginBottom: 32,
    gap: 12,
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 8,
  },
  flagIcon: {
    width: 24,
    height: 16,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '500',
  },
  phoneInputWrapper: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  phoneLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  phoneInput: {
    fontSize: 16,
    fontWeight: '500',
    padding: 0,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 16,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  saveButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
  },
  saveButton: {
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
