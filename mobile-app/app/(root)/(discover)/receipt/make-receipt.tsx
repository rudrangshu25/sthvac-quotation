import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  FlatList,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface Customer {
  id: string;
  name: string;
  company: string;
  phone: string;
}

interface PaymentInfo {
  paymentMode: string;
  referenceNo: string;
  totalPaid: string;
  paymentFor: string;
}

const PAYMENT_MODES = ['Cash', 'Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Cheque'];

export default function MakeReceiptScreen() {
  const params = useLocalSearchParams();
  const [receiptDate, setReceiptDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [receiptNo, setReceiptNo] = useState('-');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo | null>(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');

  // Handle payment info returned from add-payment-info screen
  useEffect(() => {
    if (params.paymentMode && params.totalPaid) {
      setPaymentInfo({
        paymentMode: params.paymentMode as string,
        referenceNo: (params.referenceNo as string) || '',
        totalPaid: params.totalPaid as string,
        paymentFor: (params.paymentFor as string) || '',
      });
    }
  }, [params.paymentMode, params.totalPaid, params.referenceNo, params.paymentFor]);

  // Sample customers - replace with actual data from API/state
  const customers: Customer[] = [
    {
      id: '1',
      name: 'Hello java',
      company: 'Fraud',
      phone: '1234567895',
    },
    // Add more customers as needed
  ];

  const handleGenerate = () => {
    if (!selectedCustomer) {
      Alert.alert('Error', 'Please select a customer');
      return;
    }
    if (!paymentInfo || !paymentInfo.totalPaid || parseFloat(paymentInfo.totalPaid) <= 0) {
      Alert.alert('Error', 'Please add payment information');
      return;
    }

    Alert.alert(
      'Generate Receipt',
      `Generate receipt for ${selectedCustomer.name} - ₹${paymentInfo.totalPaid}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Generate',
          onPress: () => {
            // Handle receipt generation
            Alert.alert('Success', 'Receipt generated successfully!');
            router.back();
          },
        },
      ]
    );
  };

  const selectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowCustomerModal(false);
  };

  const handleAddPaymentInfo = () => {
    router.push('/(root)/(discover)/receipt/add-payment-info');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB');
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setReceiptDate(selectedDate);
      if (Platform.OS === 'ios') {
        setShowDatePicker(false);
      }
    }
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
        <ThemedText style={styles.headerTitle}>Make Receipt</ThemedText>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Receipt Date and Number */}
        <View style={styles.dateSection}>
          <TouchableOpacity 
            style={styles.dateItem}
            onPress={() => setShowDatePicker(true)}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.label}>Receipt Date</ThemedText>
            <ThemedText style={styles.dateText}>{formatDate(receiptDate)}</ThemedText>
          </TouchableOpacity>
          <View style={styles.dateItem}>
            <ThemedText style={styles.label}>Receipt No</ThemedText>
            <ThemedText style={styles.dateText}>{receiptNo}</ThemedText>
          </View>
        </View>

        {/* Customer Selection Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>RECEIVED FROM (CUSTOMER)</ThemedText>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setShowCustomerModal(true)}
            >
              <Ionicons name="add-circle" size={32} color="#000000" />
            </TouchableOpacity>
          </View>

          {selectedCustomer && (
            <View style={styles.customerCard}>
              <View style={styles.customerInfo}>
                <ThemedText style={styles.customerName}>{selectedCustomer.name}</ThemedText>
                <ThemedText style={styles.customerCompany}>{selectedCustomer.company}</ThemedText>
                <ThemedText style={styles.customerPhone}>{selectedCustomer.phone}</ThemedText>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => setSelectedCustomer(null)}
              >
                <Ionicons name="trash-outline" size={24} color="#666" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Payment Info Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>PAYMENT INFO</ThemedText>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddPaymentInfo}
            >
              <Ionicons name="add-circle" size={32} color="#000000" />
            </TouchableOpacity>
          </View>

          {paymentInfo && (
            <View style={styles.paymentDetailsCard}>
              <View style={styles.paymentInfoRow}>
                <ThemedText style={styles.paymentLabel}>Payment Mode</ThemedText>
                <ThemedText style={styles.paymentValue}>{paymentInfo.paymentMode}</ThemedText>
              </View>
              <View style={styles.paymentInfoRow}>
                <ThemedText style={styles.paymentLabel}>Reference No</ThemedText>
                <ThemedText style={styles.paymentValue}>
                  {paymentInfo.referenceNo || '-'}
                </ThemedText>
              </View>
              <View style={styles.paymentInfoRow}>
                <ThemedText style={styles.paymentLabel}>Total Paid</ThemedText>
                <ThemedText style={[styles.paymentValue, styles.paymentAmount]}>
                  ₹{parseFloat(paymentInfo.totalPaid).toLocaleString()}
                </ThemedText>
              </View>
              <View style={styles.paymentInfoRow}>
                <ThemedText style={styles.paymentLabel}>Payment For</ThemedText>
                <ThemedText style={[styles.paymentValue, styles.paymentDescription]}>
                  {paymentInfo.paymentFor || '-'}
                </ThemedText>
              </View>
              <View style={styles.paymentCardActions}>
                <TouchableOpacity
                  style={styles.editPaymentButton}
                  onPress={handleAddPaymentInfo}
                >
                  <Ionicons name="create-outline" size={18} color="#E91E63" />
                  <ThemedText style={styles.editPaymentButtonText}>Edit</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deletePaymentButton}
                  onPress={() => setPaymentInfo(null)}
                >
                  <Ionicons name="trash-outline" size={18} color="#666" />
                  <ThemedText style={styles.deletePaymentButtonText}>Delete</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.amountSection}>
          <ThemedText style={styles.amountLabel}>Paid Amount</ThemedText>
          <ThemedText style={styles.amountValue}>
            ₹{paymentInfo?.totalPaid ? parseFloat(paymentInfo.totalPaid).toLocaleString() : '0'}
          </ThemedText>
        </View>
        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGenerate}
          activeOpacity={0.8}
        >
          <ThemedText style={styles.generateButtonText}>Generate</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Customer Selection Modal */}
      <Modal
        visible={showCustomerModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCustomerModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>Select Customer</ThemedText>
              <TouchableOpacity onPress={() => setShowCustomerModal(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={customers}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => selectCustomer(item)}
                >
                  <View>
                    <ThemedText style={styles.modalItemName}>{item.name}</ThemedText>
                    <ThemedText style={styles.modalItemCompany}>{item.company}</ThemedText>
                    <ThemedText style={styles.modalItemPhone}>{item.phone}</ThemedText>
                  </View>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={receiptDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
        />
      )}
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
  dateSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  dateItem: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  addButton: {
    padding: 0,
  },
  customerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  customerCompany: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: '#666',
  },
  deleteButton: {
    padding: 8,
  },
  paymentDetailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  paymentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
  },
  paymentInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  paymentLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    flex: 1,
  },
  paymentValue: {
    fontSize: 14,
    color: '#333',
    textAlign: 'right',
    flex: 1,
    fontWeight: '600',
  },
  paymentAmount: {
    color: '#E91E63',
    fontSize: 16,
    fontWeight: '700',
  },
  paymentDescription: {
    fontSize: 13,
  },
  paymentCardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    gap: 12,
  },
  editPaymentButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#FFF0F5',
    borderRadius: 6,
  },
  editPaymentButtonText: {
    color: '#E91E63',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  deletePaymentButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
  },
  deletePaymentButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: '#2c2c2c',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingLeft: 24,
    paddingRight: 8,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  amountSection: {
    flex: 1,
    marginRight: 16,
  },
  amountLabel: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 2,
    opacity: 0.8,
  },
  amountValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  generateButton: {
    backgroundColor: '#fff',
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c2c2c',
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
    maxHeight: '80%',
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
  modalItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  modalItemCompany: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  modalItemPhone: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 16,
  },
});
