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

interface PurchaseOrder {
  id: string;
  poNumber: string;
  customerName: string;
  companyName: string;
  date: string;
  items: number;
  totalAmount: number;
  status: 'pending' | 'approved' | 'cancelled';
}

export default function PurchaseOrderScreen() {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    // Sample data - replace with actual API call
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOrders, setFilteredOrders] = useState<PurchaseOrder[]>(purchaseOrders);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const cardBackground = '#ffffff';

  useEffect(() => {
    filterPurchaseOrders();
  }, [searchQuery, purchaseOrders]);

  const filterPurchaseOrders = () => {
    if (searchQuery.trim() === '') {
      setFilteredOrders(purchaseOrders);
    } else {
      const filtered = purchaseOrders.filter(
        (order) =>
          order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          order.poNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredOrders(filtered);
    }
  };

  const handleCreatePurchaseOrder = () => {
    // Navigate to create purchase order screen
    router.push('/(root)/(discover)/purchase-order/make-purchase-order');
  };

  const handleViewPurchaseOrder = (order: PurchaseOrder) => {
    // Navigate to view/edit purchase order screen
    Alert.alert('View Purchase Order', `View details for ${order.poNumber}`);
  };

  const handleFilter = () => {
    Alert.alert('Filter', 'Filter options: All, Pending, Approved, Cancelled');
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
        <ThemedText style={styles.headerTitle}>Purchase Order</ThemedText>
        <TouchableOpacity style={styles.menuButton} onPress={handleFilter}>
          <Ionicons name="funnel-outline" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Name, Company OR Po#"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Purchase Orders List */}
      <ScrollView style={styles.ordersList} contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={tintColor} />
          </View>
        ) : filteredOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={80} color="#ccc" />
            <ThemedText style={styles.emptyText}>You don't have any purchase order</ThemedText>
          </View>
        ) : (
          filteredOrders.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={[styles.orderCard, { backgroundColor: cardBackground }]}
              onPress={() => handleViewPurchaseOrder(order)}
            >
              <View style={styles.orderHeader}>
                <ThemedText style={styles.orderNumber}>{order.poNumber}</ThemedText>
                <ThemedText style={styles.orderDate}>{order.date}</ThemedText>
              </View>

              <View style={styles.divider} />

              <View style={styles.orderDetails}>
                <View style={styles.detailsLeft}>
                  <View style={styles.detailRow}>
                    <Ionicons name="person-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{order.customerName}</ThemedText>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="business-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{order.companyName}</ThemedText>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewPdfButton}>
                  <Ionicons name="document-text-outline" size={16} color="#e91e63" />
                  <ThemedText style={styles.viewPdfText}>View PDF</ThemedText>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity
        style={[styles.createButton, { backgroundColor: '#e91e63' }]}
        onPress={handleCreatePurchaseOrder}
      >
        <ThemedText style={styles.createButtonText}>MAKE{'\n'}PURCHASE{'\n'}ORDER</ThemedText>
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
    color: '#000000',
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
    borderRadius: 25,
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
  ordersList: {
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
  orderCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  orderDate: {
    fontSize: 13,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 12,
  },
  orderDetails: {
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
