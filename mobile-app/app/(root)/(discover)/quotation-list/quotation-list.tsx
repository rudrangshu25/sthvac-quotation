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

interface Quotation {
  id: string;
  quotationNumber: string;
  customerName: string;
  companyName: string;
  date: string;
  items: number;
  totalAmount: number;
  status: 'pending' | 'accepted' | 'rejected';
}

export default function QuotationListScreen() {
  const [quotations, setQuotations] = useState<Quotation[]>([
    //Sample data - replace with actual API call
    {
      id: '1',
      quotationNumber: 'QT-2024-001',
      customerName: 'John Doe',
      companyName: 'ABC Corporation',
      date: '2024-12-07',
      items: 5,
      totalAmount: 15000,
      status: 'pending',
    },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredQuotations, setFilteredQuotations] = useState<Quotation[]>(quotations);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const cardBackground = '#ffffff';

  useEffect(() => {
    filterQuotations();
  }, [searchQuery, quotations]);

  const filterQuotations = () => {
    if (searchQuery.trim() === '') {
      setFilteredQuotations(quotations);
    } else {
      const filtered = quotations.filter(
        (quotation) =>
          quotation.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          quotation.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          quotation.quotationNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredQuotations(filtered);
    }
  };

  const handleCreateQuotation = () => {
    // Navigate to create quotation screen
    router.push('/(root)/(discover)/make-quotation/make-quotation');
  };

  const handleViewQuotation = (quotation: Quotation) => {
    // Navigate to view/edit quotation screen
    Alert.alert('View Quotation', `View details for ${quotation.quotationNumber}`);
  };

  const handleFilter = () => {
    Alert.alert('Filter', 'Filter options: All, Pending, Accepted, Rejected');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return '#4CAF50';
      case 'pending':
        return '#FF9800';
      case 'rejected':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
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
        <ThemedText style={styles.headerTitle}>Quotation</ThemedText>
        <TouchableOpacity style={styles.menuButton} onPress={handleFilter}>
          <Ionicons name="funnel-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Name, Company OR Quotation#"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Quotations List */}
      <ScrollView style={styles.quotationsList} contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={tintColor} />
          </View>
        ) : filteredQuotations.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={80} color="#ccc" />
            <ThemedText style={styles.emptyText}>You don't have any quotation</ThemedText>
          </View>
        ) : (
          filteredQuotations.map((quotation) => (
            <TouchableOpacity
              key={quotation.id}
              style={[styles.quotationCard, { backgroundColor: cardBackground }]}
              onPress={() => handleViewQuotation(quotation)}
            >
              <View style={styles.quotationHeader}>
                <View style={styles.quotationHeaderLeft}>
                  <ThemedText style={styles.quotationNumber}>{quotation.quotationNumber}</ThemedText>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(quotation.status) }]}>
                    <ThemedText style={styles.statusText}>{getStatusLabel(quotation.status)}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.quotationDate}>{quotation.date}</ThemedText>
              </View>

              <View style={styles.divider} />

              <View style={styles.quotationDetails}>
                <View style={styles.detailsLeft}>
                  <View style={styles.detailRow}>
                    <Ionicons name="person-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{quotation.customerName}</ThemedText>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="business-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{quotation.companyName}</ThemedText>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewPdfButton}>
                  <Ionicons name="document-text-outline" size={16} color="#e91e63" />
                  <ThemedText style={styles.viewPdfText}>View PDF</ThemedText>
                </TouchableOpacity>
              </View>

              <View style={styles.quotationFooter}>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Items</ThemedText>
                  <ThemedText style={styles.footerValue}>{quotation.items}</ThemedText>
                </View>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Total</ThemedText>
                  <ThemedText style={styles.footerValue}>₹{quotation.totalAmount.toLocaleString()}</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity
        style={[styles.createButton, { backgroundColor: '#e91e63' }]}
        onPress={handleCreateQuotation}
      >
        <ThemedText style={styles.createButtonText}>MAKE{'\n'}QUOTATION</ThemedText>
      </TouchableOpacity>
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
  menuButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  quotationsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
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
    paddingTop: 120,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
    textAlign: 'center',
  },
  quotationCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quotationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  quotationHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quotationNumber: {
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
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  quotationDate: {
    fontSize: 13,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 12,
  },
  quotationDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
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
    color: '#333',
  },
  quotationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerItem: {
    alignItems: 'center',
  },
  footerLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  footerValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  viewPdfButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e91e63',
  },
  viewPdfText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e91e63',
  },
  createButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
});
