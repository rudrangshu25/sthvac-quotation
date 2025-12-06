import { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function AddCustomerScreen() {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [otherInfo, setOtherInfo] = useState('');
  const [gstinNumber, setGstinNumber] = useState('');
  const [state, setState] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');

  const handleAddCustomer = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter customer name');
      return;
    }
    if (!mobile.trim()) {
      Alert.alert('Error', 'Please enter mobile number');
      return;
    }

    // TODO: Add API call to save customer
    Alert.alert('Success', 'Customer added successfully', [
      {
        text: 'OK',
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#fff' }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Add Customer</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.contentContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
          {/* Name Field with Icon */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
            <Ionicons name="person-add" size={24} color="#666" style={styles.inputIcon} />
          </View>

          {/* Company Name */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Company Name"
              placeholderTextColor="#999"
              value={companyName}
              onChangeText={setCompanyName}
            />
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Mobile */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Mobile"
              placeholderTextColor="#999"
              value={mobile}
              onChangeText={setMobile}
              keyboardType="phone-pad"
            />
          </View>

          {/* Address 1 */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Address 1"
              placeholderTextColor="#999"
              value={address1}
              onChangeText={setAddress1}
            />
          </View>

          {/* Address 2 */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Address 2"
              placeholderTextColor="#999"
              value={address2}
              onChangeText={setAddress2}
            />
          </View>

          {/* Other Info */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Other Info"
              placeholderTextColor="#999"
              value={otherInfo}
              onChangeText={setOtherInfo}
              multiline
            />
          </View>

          {/* GSTIN Number */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="GSTIN Number"
              placeholderTextColor="#999"
              value={gstinNumber}
              onChangeText={setGstinNumber}
              autoCapitalize="characters"
            />
          </View>

          {/* State */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="State"
              placeholderTextColor="#999"
              value={state}
              onChangeText={setState}
            />
          </View>

          {/* Shipping Details Section */}
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>Shipping Details</ThemedText>
          </View>

          {/* Shipping Address */}
          <View style={[styles.inputContainer, styles.multilineContainer]}>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Shipping Address"
              placeholderTextColor="#999"
              value={shippingAddress}
              onChangeText={setShippingAddress}
              multiline
            />
          </View>

          {/* Extra padding for fixed button */}
          <View style={{ height: 80 }} />
        </ScrollView>
        </KeyboardAvoidingView>

        {/* Fixed Add Button */}
        <View style={styles.fixedButtonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddCustomer}
          >
            <ThemedText style={styles.addButtonText}>Add</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  contentContainer: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  inputContainer: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  multilineContainer: {
    alignItems: 'flex-start',
    paddingVertical: 16,
  },
  multilineInput: {
    textAlignVertical: 'top',
  },
  inputIcon: {
    marginLeft: 12,
  },
  sectionHeader: {
    backgroundColor: '#F0F0F0',
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 20,
  },
  addButton: {
    backgroundColor: '#333',
    borderRadius: 12,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
