import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  companyName: string;
  date: string;
  items: number;
  totalAmount: number;
  status: 'paid' | 'pending' | 'overdue';
}

export default function InvoiceListScreen() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    // Sample data - replace with actual API call
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredInvoices, setFilteredInvoices] = useState<Invoice[]>(invoices);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const cardBackground = '#ffffff';

  useEffect(() => {
    filterInvoices();
  }, [searchQuery, invoices]);

  const filterInvoices = () => {
    if (searchQuery.trim() === '') {
      setFilteredInvoices(invoices);
    } else {
      const filtered = invoices.filter(
        (invoice) =>
          invoice.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          invoice.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredInvoices(filtered);
    }
  };

  const handleCreateInvoice = () => {
    // Navigate to create invoice screen
    router.push('/(root)/(discover)/make-invoice/make-invoice');
  };

  const handleViewInvoice = (invoice: Invoice) => {
    // Navigate to view/edit invoice screen
    Alert.alert('View Invoice', `View details for ${invoice.invoiceNumber}`);
  };

  const handleFilter = () => {
    Alert.alert('Filter', 'Filter options: All, Paid, Pending, Overdue');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return '#4CAF50';
      case 'pending':
        return '#FF9800';
      case 'overdue':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#333" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Invoice</ThemedText>
        <TouchableOpacity style={styles.menuButton} onPress={handleFilter}>
          <Ionicons name="funnel-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Name, Company OR Invoice#"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Invoices List */}
      <ScrollView style={styles.invoicesList} contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={tintColor} />
          </View>
        ) : filteredInvoices.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={80} color="#ccc" />
            <ThemedText style={styles.emptyText}>You don't have any invoice</ThemedText>
          </View>
        ) : (
          filteredInvoices.map((invoice) => (
            <TouchableOpacity
              key={invoice.id}
              style={[styles.invoiceCard, { backgroundColor: cardBackground }]}
              onPress={() => handleViewInvoice(invoice)}
            >
              <View style={styles.invoiceHeader}>
                <View style={styles.invoiceHeaderLeft}>
                  <ThemedText style={styles.invoiceNumber}>{invoice.invoiceNumber}</ThemedText>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(invoice.status) }]}>
                    <ThemedText style={styles.statusText}>{getStatusLabel(invoice.status)}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.invoiceDate}>{invoice.date}</ThemedText>
              </View>

              <View style={styles.divider} />

              <View style={styles.invoiceDetails}>
                <View style={styles.detailsLeft}>
                  <View style={styles.detailRow}>
                    <Ionicons name="person-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{invoice.customerName}</ThemedText>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="business-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{invoice.companyName}</ThemedText>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewPdfButton}>
                  <Ionicons name="document-text-outline" size={16} color="#e91e63" />
                  <ThemedText style={styles.viewPdfText}>View PDF</ThemedText>
                </TouchableOpacity>
              </View>

              <View style={styles.invoiceFooter}>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Items</ThemedText>
                  <ThemedText style={styles.footerValue}>{invoice.items}</ThemedText>
                </View>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Total</ThemedText>
                  <ThemedText style={styles.footerValue}>₹{invoice.totalAmount.toLocaleString()}</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity
        style={styles.createButton}
        onPress={handleCreateInvoice}
      >
        <ThemedText style={styles.createButtonText}>MAKE{'\n'}INVOICE</ThemedText>
      </TouchableOpacity>
    </SafeAreaView>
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
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'center',
  },
  menuButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  invoicesList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
  invoiceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  invoiceHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  invoiceNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  invoiceDate: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  invoiceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  detailsLeft: {
    flex: 1,
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
  },
  viewPdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  viewPdfText: {
    fontSize: 12,
    color: '#e91e63',
    fontWeight: '600',
  },
  invoiceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerItem: {
    flex: 1,
  },
  footerLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  footerValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  createButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#e91e63',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  createButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
    lineHeight: 16,
  },
});
