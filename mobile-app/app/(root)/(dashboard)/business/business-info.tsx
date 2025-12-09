import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useAuth } from '@/contexts/AuthContext';

interface BusinessInfoData {
  businessName: string;
  contactName: string;
  email: string;
  phoneNumber: string;
  address1: string;
  address2: string;
  address3: string;
  gstinLabel: string;
  gstinNumber: string;
  state: string;
  businessCategory: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  upiId: string;
  logoUri: string | null;
  signatureUri: string | null;
}

export default function BusinessInfoScreen() {
  const { user } = useAuth();

  const [formData, setFormData] = useState<BusinessInfoData>({
    businessName: '',
    contactName: '',
    email: user?.email || '',
    phoneNumber: '',
    address1: '',
    address2: '',
    address3: '',
    gstinLabel: 'GSTIN',
    gstinNumber: '',
    state: '',
    businessCategory: '',
    accountName: '',
    accountNumber: '',
    bankName: '',
    upiId: '',
    logoUri: null,
    signatureUri: null,
  });
  const [isLoading, setIsLoading] = useState(false);

  const textColor = useThemeColor({}, 'text');
  const iconColor = useThemeColor({}, 'icon');

  const updateField = (field: keyof BusinessInfoData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const pickImage = (type: 'logo' | 'signature') => {
    // TODO: Implement image picker when expo-image-picker is properly installed
    Alert.alert(
      'Coming Soon',
      `${type === 'logo' ? 'Logo' : 'Signature'} upload will be available soon.`
    );
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // TODO: Save business info to backend
      console.log('Business Info:', formData);
      Alert.alert('Success', 'Business information saved successfully!', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save business information.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderInput = (
    placeholder: string,
    value: string,
    field: keyof BusinessInfoData,
    options?: {
      label?: string;
      keyboardType?: 'default' | 'email-address' | 'phone-pad';
      multiline?: boolean;
    }
  ) => (
    <View style={styles.inputWrapper}>
      {options?.label && (
        <ThemedText style={[styles.inputLabel, { color: iconColor }]}>
          {options.label}
        </ThemedText>
      )}
      <TextInput
        style={[
          styles.input,
          { color: textColor, backgroundColor: '#F5F5F5', borderColor: '#E0E0E0' },
          options?.multiline && styles.multilineInput,
        ]}
        placeholder={placeholder}
        placeholderTextColor={iconColor}
        value={value}
        onChangeText={(text) => updateField(field, text)}
        keyboardType={options?.keyboardType || 'default'}
        multiline={options?.multiline}
        autoCapitalize="none"
      />
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#fff' }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Business Info</ThemedText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo and Signature Section */}
        <View style={styles.imageSection}>
          {/* Logo Picker */}
          <TouchableOpacity
            style={styles.imagePickerContainer}
            onPress={() => pickImage('logo')}
          >
            <View style={[styles.imagePicker, { backgroundColor: '#1A1A1A' }]}>
              {formData.logoUri ? (
                <Image source={{ uri: formData.logoUri }} style={styles.pickedImage} />
              ) : (
                <ThemedText style={styles.imagePickerText}>ADD{'\n'}LOGO</ThemedText>
              )}
            </View>
            <View style={styles.editIconContainer}>
              <Ionicons name="pencil" size={14} color="#1A1A1A" />
            </View>
          </TouchableOpacity>

          {/* Signature Picker */}
          <TouchableOpacity
            style={styles.imagePickerContainer}
            onPress={() => pickImage('signature')}
          >
            <View style={[styles.imagePicker, { backgroundColor: '#1A1A1A' }]}>
              {formData.signatureUri ? (
                <Image source={{ uri: formData.signatureUri }} style={styles.pickedImage} />
              ) : (
                <ThemedText style={styles.imagePickerText}>ADD{'\n'}SIGNATURE</ThemedText>
              )}
            </View>
            <View style={styles.editIconContainer}>
              <Ionicons name="pencil" size={14} color="#1A1A1A" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Basic Info */}
        {renderInput('Business Name', formData.businessName, 'businessName')}
        {renderInput('Contact Name', formData.contactName, 'contactName')}
        {renderInput('Email', formData.email, 'email', {
          label: 'Email',
          keyboardType: 'email-address'
        })}
        {renderInput('Phone Number', formData.phoneNumber, 'phoneNumber', {
          keyboardType: 'phone-pad'
        })}
        {renderInput('Address 1', formData.address1, 'address1')}
        {renderInput('Address 2', formData.address2, 'address2')}
        {renderInput('Address 3', formData.address3, 'address3')}

        {/* GSTIN/PAN/VAT Section */}
        {renderInput('GSTIN/PAN/VAT/Business Label', formData.gstinLabel, 'gstinLabel', {
          label: 'GSTIN/PAN/VAT/Business Label'
        })}
        {renderInput('GSTIN/PAN/VAT/Business Number', formData.gstinNumber, 'gstinNumber')}
        {renderInput('State', formData.state, 'state')}
        {renderInput('Business Category', formData.businessCategory, 'businessCategory')}

        {/* Payment Instructions - Bank Details */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Payment Instructions - Bank Details</ThemedText>
        </View>

        <View style={styles.bankInfoContainer}>
          <ThemedText style={[styles.inputLabel, { color: iconColor }]}>Bank Info</ThemedText>
          <View style={[styles.bankInfoBox, { backgroundColor: '#F5F5F5', borderColor: '#E0E0E0' }]}>
            <View style={styles.bankInfoRow}>
              <ThemedText style={{ color: textColor }}>Account Name : </ThemedText>
              <TextInput
                style={[styles.inlineInput, { color: textColor }]}
                value={formData.accountName}
                onChangeText={(text) => updateField('accountName', text)}
                placeholder="#######"
                placeholderTextColor={iconColor}
              />
            </View>
            <View style={styles.bankInfoRow}>
              <ThemedText style={{ color: textColor }}>Account Number : </ThemedText>
              <TextInput
                style={[styles.inlineInput, { color: textColor }]}
                value={formData.accountNumber}
                onChangeText={(text) => updateField('accountNumber', text)}
                placeholder="#######"
                placeholderTextColor={iconColor}
                keyboardType="number-pad"
              />
            </View>
            <View style={styles.bankInfoRow}>
              <ThemedText style={{ color: textColor }}>Bank Name : </ThemedText>
              <TextInput
                style={[styles.inlineInput, { color: textColor }]}
                value={formData.bankName}
                onChangeText={(text) => updateField('bankName', text)}
                placeholder="#######"
                placeholderTextColor={iconColor}
              />
            </View>
          </View>
        </View>

        {renderInput('UPI ID', formData.upiId, 'upiId')}
        <ThemedText style={[styles.upiNote, { color: iconColor }]}>
          This UPI ID will be used to generate Dynamic QR codes on the Quotations and invoices.
        </ThemedText>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: '#1A1A1A' }]}
          onPress={handleSave}
          disabled={isLoading}
        >
          <ThemedText style={styles.saveButtonText}>
            {isLoading ? 'Saving...' : 'Save'}
          </ThemedText>
        </TouchableOpacity>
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
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  imageSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 32,
    marginTop: 16,
  },
  imagePickerContainer: {
    position: 'relative',
  },
  imagePicker: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imagePickerText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  pickedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  editIconContainer: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  inputWrapper: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    marginBottom: 6,
    marginLeft: 4,
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  sectionHeader: {
    backgroundColor: '#F0F0F0',
    marginHorizontal: -20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  bankInfoContainer: {
    marginBottom: 16,
  },
  bankInfoBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  bankInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inlineInput: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  upiNote: {
    fontSize: 12,
    marginTop: -8,
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  saveButton: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});