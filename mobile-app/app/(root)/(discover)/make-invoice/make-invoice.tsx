import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const MakeInvoice = () => {
  const getCurrentDate = () => {
    const today = new Date();
    return `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
  };

  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [showInvoiceDatePicker, setShowInvoiceDatePicker] = useState(false);
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);
  const [invoiceDateText, setInvoiceDateText] = useState(getCurrentDate());
  const [dueDateText, setDueDateText] = useState('');
  const [invoiceNo, setInvoiceNo] = useState('');
  const [poNo, setPoNo] = useState('');
  const [otherInfo, setOtherInfo] = useState('');
  const [amountDue, setAmountDue] = useState(0);

  // Other Charge Modal States
  const [showOtherChargeModal, setShowOtherChargeModal] = useState(false);
  const [otherChargeLabel, setOtherChargeLabel] = useState('Other Charges');
  const [otherChargeAmount, setOtherChargeAmount] = useState('');
  const [isTaxable, setIsTaxable] = useState(false);

  const onInvoiceDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || invoiceDate;
    setShowInvoiceDatePicker(Platform.OS === 'ios');
    setInvoiceDate(currentDate);

    const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
    setInvoiceDateText(formattedDate);
  };

  const onDueDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dueDate;
    setShowDueDatePicker(Platform.OS === 'ios');
    setDueDate(currentDate);

    const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
    setDueDateText(formattedDate);
  };

  const handleGenerate = () => {
    // Handle invoice generation
    console.log('Generate invoice');
  };

  const handleSaveOtherCharge = () => {
    // Save other charge logic
    console.log('Other Charge:', { otherChargeLabel, otherChargeAmount, isTaxable });
    setShowOtherChargeModal(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#333" />

      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Make Invoice</Text>
      </View>

      {/* Top Section - White Background */}
      <View style={styles.topSection}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.headerItem} onPress={() => setShowInvoiceDatePicker(true)}>
            <Text style={styles.label}>Invoice Date</Text>
            <Text style={styles.dateText}>{invoiceDateText}</Text>
          </TouchableOpacity>
          <View style={styles.headerItem}>
            <Text style={styles.labelRight}>Invoice No</Text>
            <Text style={styles.invoiceNo}>{invoiceNo || '-'}</Text>
          </View>
        </View>

        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.headerItem} onPress={() => setShowDueDatePicker(true)}>
            <Text style={styles.label}>Due Date</Text>
            <Text style={styles.dateText}>{dueDateText || '-'}</Text>
          </TouchableOpacity>
          <View style={styles.headerItem}>
            <Text style={styles.labelRight}>PO No</Text>
            <Text style={styles.invoiceNo}>{poNo || '-'}</Text>
          </View>
        </View>

        <View style={styles.otherInfoContainer}>
          <Text style={styles.label}>Other Info:</Text>
          <TextInput
            style={styles.otherInfoInput}
            value={otherInfo}
            onChangeText={setOtherInfo}
            placeholder=""
            multiline
          />
        </View>
      </View>

      {/* Scrollable Content Area */}
      <ScrollView style={styles.scrollContent} contentContainerStyle={styles.scrollContentContainer} showsVerticalScrollIndicator={false}>
        {/* BILL TO (CUSTOMER) Section */}
        <TouchableOpacity style={styles.sectionButton}>
          <Text style={styles.sectionText}>BILL TO (CUSTOMER)</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* PRODUCTS Section */}
        <TouchableOpacity style={styles.sectionButton}>
          <Text style={styles.sectionText}>PRODUCTS</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* OTHER CHARGE Section */}
        <TouchableOpacity style={styles.sectionButton} onPress={() => setShowOtherChargeModal(true)}>
          <Text style={styles.sectionText}>OTHER CHARGE</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* TERMS & CONDITIONS Section */}
        <TouchableOpacity style={styles.sectionButton}>
          <Text style={styles.sectionText}>TERMS & CONDITIONS</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        {/* PAID INFO Section */}
        <TouchableOpacity style={styles.sectionButton}>
          <Text style={styles.sectionText}>PAID INFO</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Invoice Date Picker */}
      {showInvoiceDatePicker && (
        <DateTimePicker
          value={invoiceDate}
          mode="date"
          display="default"
          onChange={onInvoiceDateChange}
        />
      )}

      {/* Due Date Picker */}
      {showDueDatePicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="default"
          onChange={onDueDateChange}
        />
      )}

      {/* Other Charge Modal */}
      <Modal
        visible={showOtherChargeModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowOtherChargeModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowOtherChargeModal(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalContent}>
              {/* Modal Handle */}
              <TouchableOpacity onPress={() => setShowOtherChargeModal(false)}>
                <View style={styles.modalHandle} />
              </TouchableOpacity>

              {/* Modal Title */}
              <Text style={styles.modalTitle}>Other Charge Info</Text>

              {/* Other Charge Label Input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Other Charge Label</Text>
                <TextInput
                  style={styles.input}
                  value={otherChargeLabel}
                  onChangeText={setOtherChargeLabel}
                  placeholder="Other Charges"
                />
              </View>

              {/* Other Charge Amount Input */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Other Charge Amount</Text>
                <TextInput
                  style={styles.input}
                  value={otherChargeAmount}
                  onChangeText={setOtherChargeAmount}
                  placeholder="0"
                  keyboardType="numeric"
                />
              </View>

              {/* Is Taxable Checkbox */}
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setIsTaxable(!isTaxable)}
              >
                <Text style={styles.checkboxLabel}>Is Taxable?</Text>
                <View style={[styles.checkbox, isTaxable && styles.checkboxChecked]}>
                  {isTaxable && <Ionicons name="checkmark" size={18} color="#fff" />}
                </View>
              </TouchableOpacity>

              {/* Save Button */}
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveOtherCharge}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Bottom Section with Amount and Generate Button */}
      <View style={styles.bottomBar}>
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Amount Due</Text>
          <Text style={styles.amountValue}>₹{amountDue}</Text>
        </View>
        <TouchableOpacity style={styles.generateButton} onPress={handleGenerate}>
          <Text style={styles.generateButtonText}>Generate</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  topSection: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerItem: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  labelRight: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    textAlign: 'right',
  },
  dateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  invoiceNo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    textAlign: 'right',
  },
  otherInfoContainer: {
    marginTop: 8,
  },
  otherInfoInput: {
    fontSize: 14,
    color: '#000',
    minHeight: 20,
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#f5f5f5',
  },
  scrollContentContainer: {
    paddingTop: 16,
    paddingBottom: 120,
  },
  sectionButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#2c2c2c',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
    minHeight: 400,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000',
  },
  checkboxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 8,
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#000',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2c2c2c',
    borderColor: '#2c2c2c',
  },
  saveButton: {
    backgroundColor: '#2c2c2c',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default MakeInvoice;
