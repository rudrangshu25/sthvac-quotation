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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function MakeProformaInvoice() {
  const getCurrentDate = () => {
    const today = new Date();
    return `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
  };

  const [date, setDate] = useState(new Date());
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);
  const [proformaInvoiceDate, setProformaInvoiceDate] = useState(getCurrentDate());
  const [proformaDueDate, setProformaDueDate] = useState('');
  const [proformaInvoiceNo, setProformaInvoiceNo] = useState('');
  const [poNo, setPoNo] = useState('');
  const [otherInfo, setOtherInfo] = useState('');

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);

    const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
    setProformaInvoiceDate(formattedDate);
  };

  const onDueDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dueDate;
    setShowDueDatePicker(Platform.OS === 'ios');
    setDueDate(currentDate);

    const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
    setProformaDueDate(formattedDate);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#333" />

      {/* Dark Header Section */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Make Proforma Invoice</Text>
      </View>

      {/* White Top Section with Form Fields */}
      <View style={styles.whiteSection}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.halfInput} onPress={() => setShowDatePicker(true)}>
            <Text style={styles.label}>Proforma Invoice Date</Text>
            <View style={styles.dateContainer}>
              <Text style={styles.value}>{proformaInvoiceDate}</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Proforma Invoice No</Text>
            <Text style={styles.value}>-</Text>
          </View>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.halfInput} onPress={() => setShowDueDatePicker(true)}>
            <Text style={styles.label}>Due Date</Text>
            <View style={styles.dateContainer}>
              <Text style={styles.value}>{proformaDueDate || '-'}</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.halfInput}>
            <Text style={styles.label}>PO No</Text>
            <Text style={styles.value}>-</Text>
          </View>
        </View>

        <View style={styles.fullInput}>
          <Text style={styles.label}>Other Info:</Text>
        </View>
      </View>

      {/* Gray Section with Action Cards */}
      <ScrollView
        style={styles.graySection}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>BILL TO (CUSTOMER)</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>PRODUCTS</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>OTHER CHARGE</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>TERMS & CONDITIONS</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>PAID INFO</Text>
          <View style={styles.addButton}>
            <Ionicons name="add" size={24} color="#fff" />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Date Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}
      {showDueDatePicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="default"
          onChange={onDueDateChange}
        />
      )}

      {/* Bottom Section with Amount and Generate Button */}
      <View style={styles.bottomBar}>
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Amount Due</Text>
          <Text style={styles.amountValue}>₹0</Text>
        </View>
        <TouchableOpacity style={styles.generateButton}>
          <Text style={styles.generateButtonText}>Generate</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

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
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  whiteSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  halfInput: {
    flex: 1,
    marginRight: 10,
  },
  fullInput: {
    marginBottom: 10,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  graySection: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  card: {
    backgroundColor: '#e8e8e8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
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
});
