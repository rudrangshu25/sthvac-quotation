import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

const PAYMENT_MODES = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Cheque'];

export default function AddPaymentInfoScreen() {
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [referenceNo, setReferenceNo] = useState('');
  const [totalPaid, setTotalPaid] = useState('');
  const [paymentFor, setPaymentFor] = useState('');
  const [showPaymentModeModal, setShowPaymentModeModal] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');

  const handleSave = () => {
    if (!totalPaid || parseFloat(totalPaid) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    // Navigate back with payment info data
    router.push({
      pathname: '/(root)/(discover)/receipt/make-receipt',
      params: {
        paymentMode,
        referenceNo,
        totalPaid,
        paymentFor,
      },
    });
  };

  const selectPaymentMode = (mode: string) => {
    setPaymentMode(mode);
    setShowPaymentModeModal(false);
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: '#f5f5f5' }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000000" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Add Payment Info</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formCard}>
          {/* Payment Mode */}
          <View style={styles.fieldContainer}>
            <ThemedText style={styles.fieldLabel}>Payment Mode *</ThemedText>
            <TouchableOpacity
              style={styles.selectField}
              onPress={() => setShowPaymentModeModal(true)}
            >
              <ThemedText style={styles.selectFieldText}>{paymentMode}</ThemedText>
              <Ionicons name="chevron-down" size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Reference No */}
          <View style={styles.fieldContainer}>
            <ThemedText style={styles.fieldLabel}>Reference No</ThemedText>
            <TextInput
              style={styles.inputField}
              value={referenceNo}
              onChangeText={setReferenceNo}
              placeholder="Enter reference number"
              placeholderTextColor="#999"
            />
          </View>

          {/* Total Paid */}
          <View style={styles.fieldContainer}>
            <ThemedText style={styles.fieldLabel}>Total Paid *</ThemedText>
            <View style={styles.amountInputContainer}>
              <ThemedText style={styles.currencySymbol}>₹</ThemedText>
              <TextInput
                style={styles.amountInput}
                value={totalPaid}
                onChangeText={setTotalPaid}
                placeholder="0"
                placeholderTextColor="#999"
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Payment For */}
          <View style={styles.fieldContainer}>
            <ThemedText style={styles.fieldLabel}>Payment For</ThemedText>
            <TextInput
              style={[styles.inputField, styles.textArea]}
              value={paymentFor}
              onChangeText={setPaymentFor}
              placeholder="Enter payment description or purpose"
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Info Text */}
          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color="#2196F3" />
            <ThemedText style={styles.infoText}>
              Fields marked with * are required
            </ThemedText>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.saveButtonText}>Save</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Payment Mode Selection Modal */}
      <Modal
        visible={showPaymentModeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPaymentModeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>Select Payment Mode</ThemedText>
              <TouchableOpacity onPress={() => setShowPaymentModeModal(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={PAYMENT_MODES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => selectPaymentMode(item)}
                >
                  <View style={styles.modalItemContent}>
                    <Ionicons 
                      name={
                        item === 'Cash' ? 'cash-outline' :
                        item === 'Credit Card' ? 'card-outline' :
                        item === 'Debit Card' ? 'card-outline' :
                        item === 'UPI' ? 'phone-portrait-outline' :
                        item === 'Net Banking' ? 'globe-outline' :
                        'document-text-outline'
                      } 
                      size={24} 
                      color="#666" 
                      style={styles.modalItemIcon}
                    />
                    <ThemedText style={styles.modalItemName}>{item}</ThemedText>
                  </View>
                  {paymentMode === item && (
                    <Ionicons name="checkmark-circle" size={24} color="#E91E63" />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </View>
      </Modal>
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
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  fieldContainer: {
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputField: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectField: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectFieldText: {
    fontSize: 16,
    color: '#333',
  },
  amountInputContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingLeft: 14,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    padding: 14,
    fontSize: 16,
    color: '#333',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#2196F3',
    marginLeft: 8,
    flex: 1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#E91E63',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  modalItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  modalItemIcon: {
    marginRight: 12,
  },
  modalItemName: {
    fontSize: 16,
    color: '#333',
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 16,
  },
});
