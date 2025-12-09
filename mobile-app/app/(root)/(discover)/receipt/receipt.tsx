import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface Receipt {
  id: string;
  receiptNumber: string;
  name: string;
  company: string;
  phone: string;
  amount: number;
  date: string;
}

export default function ReceiptScreen() {
  const [receipts, setReceipts] = useState<Receipt[]>([
    {
      id: '1',
      receiptNumber: 'RECEIPT-1',
      name: 'Hello java',
      company: 'Fraud',
      phone: '1234567895',
      amount: 1000,
      date: '07/12/2025',
    },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredReceipts, setFilteredReceipts] = useState<Receipt[]>(receipts);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');

  useEffect(() => {
    filterReceipts();
  }, [searchQuery, receipts]);

  const filterReceipts = () => {
    if (searchQuery.trim() === '') {
      setFilteredReceipts(receipts);
    } else {
      const filtered = receipts.filter(
        (receipt) =>
          receipt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          receipt.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          receipt.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredReceipts(filtered);
    }
  };

  const handleReceiptPress = (receipt: Receipt) => {
    // Navigate to receipt details or edit screen
    Alert.alert('Receipt Details', `Receipt #${receipt.receiptNumber} - ${receipt.name}`);
  };

  const handleViewPDF = (receipt: Receipt) => {
    // Handle PDF viewing
    Alert.alert('View PDF', `Opening PDF for ${receipt.receiptNumber}`);
  };

  const handleMakeReceipt = () => {
    router.push('/(root)/(discover)/receipt/make-receipt');
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#ffffff' }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000000" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Receipt</ThemedText>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="funnel-outline" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by Name, Company OR Receipt#"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Receipt List */}
      <ScrollView 
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <ActivityIndicator size="large" color={tintColor} style={styles.loader} />
        ) : filteredReceipts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={64} color="#ccc" />
            <ThemedText style={styles.emptyText}>
              {searchQuery ? 'No receipts found' : 'No receipts yet'}
            </ThemedText>
          </View>
        ) : (
          filteredReceipts.map((receipt) => (
            <TouchableOpacity
              key={receipt.id}
              style={styles.receiptCard}
              onPress={() => handleReceiptPress(receipt)}
              activeOpacity={0.7}
            >
              <View style={styles.receiptContent}>
                <View style={styles.receiptLeft}>
                  <ThemedText style={styles.receiptName}>{receipt.name}</ThemedText>
                  <ThemedText style={styles.receiptCompany}>{receipt.company}</ThemedText>
                  <ThemedText style={styles.receiptPhone}>{receipt.phone}</ThemedText>
                </View>
                <View style={styles.receiptRight}>
                  <ThemedText style={styles.receiptNumber}>{receipt.receiptNumber}</ThemedText>
                  <ThemedText style={styles.receiptDate}>{receipt.date}</ThemedText>
                  <ThemedText style={styles.receiptAmount}>₹{receipt.amount.toLocaleString()}</ThemedText>
                </View>
              </View>
              <TouchableOpacity
                style={styles.viewPdfButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleViewPDF(receipt);
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="document-text-outline" size={16} color="#E91E63" />
                <ThemedText style={styles.viewPdfText}>View PDF</ThemedText>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: '#E91E63' }]}
        onPress={handleMakeReceipt}
        activeOpacity={0.8}
      >
        <ThemedText style={styles.fabText}>MAKE{'\n'}RECEIPT</ThemedText>
      </TouchableOpacity>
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
    paddingTop: 50,
    paddingBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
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
    marginRight: 40, // Balance with back button
  },
  filterButton: {
    padding: 8,
  },
  searchContainer: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  loader: {
    marginTop: 50,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
  },
  receiptCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  receiptContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  receiptLeft: {
    flex: 1,
    justifyContent: 'center',
  },
  receiptName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  receiptCompany: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  receiptPhone: {
    fontSize: 14,
    color: '#666',
  },
  receiptRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  receiptNumber: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  receiptDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  receiptAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  viewPdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  viewPdfText: {
    color: '#E91E63',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 16,
  },
});
