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

interface DeliveryNote {
  id: string;
  deliveryNoteNumber: string;
  customerName: string;
  companyName: string;
  date: string;
  items: number;
  totalAmount: number;
  status: 'pending' | 'delivered' | 'cancelled';
}

export default function DeliveryNoteScreen() {
  const [deliveryNotes, setDeliveryNotes] = useState<DeliveryNote[]>([
    //Sample data - replace with actual API call
    {
      id: '1',
      deliveryNoteNumber: 'DN-2024-001',
      customerName: 'John Doe',
      companyName: 'ABC Corporation',
      date: '2024-12-07',
      items: 5,
      totalAmount: 15000,
      status: 'pending',
    },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredNotes, setFilteredNotes] = useState<DeliveryNote[]>(deliveryNotes);
  const [isLoading, setIsLoading] = useState(false);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const cardBackground = '#ffffff';

  useEffect(() => {
    filterDeliveryNotes();
  }, [searchQuery, deliveryNotes]);

  const filterDeliveryNotes = () => {
    if (searchQuery.trim() === '') {
      setFilteredNotes(deliveryNotes);
    } else {
      const filtered = deliveryNotes.filter(
        (note) =>
          note.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          note.deliveryNoteNumber.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredNotes(filtered);
    }
  };

  const handleCreateDeliveryNote = () => {
    // Navigate to create delivery note screen
    router.push('/(root)/(discover)/delivery-note/make-delivery-note');
  };

  const handleViewDeliveryNote = (note: DeliveryNote) => {
    // Navigate to view/edit delivery note screen
    Alert.alert('View Delivery Note', `View details for ${note.deliveryNoteNumber}`);
  };

  const handleFilter = () => {
    Alert.alert('Filter', 'Filter options: All, Pending, Delivered, Cancelled');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return '#4CAF50';
      case 'pending':
        return '#FF9800';
      case 'cancelled':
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
        <ThemedText style={styles.headerTitle}>Delivery Note</ThemedText>
        <TouchableOpacity style={styles.menuButton} onPress={handleFilter}>
          <Ionicons name="funnel-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Name, Company OR Delivery Note#"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Delivery Notes List */}
      <ScrollView style={styles.notesList} contentContainerStyle={styles.scrollContent}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={tintColor} />
          </View>
        ) : filteredNotes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={80} color="#ccc" />
            <ThemedText style={styles.emptyText}>You don't have any delivery note</ThemedText>
          </View>
        ) : (
          filteredNotes.map((note) => (
            <TouchableOpacity
              key={note.id}
              style={[styles.noteCard, { backgroundColor: cardBackground }]}
              onPress={() => handleViewDeliveryNote(note)}
            >
              <View style={styles.noteHeader}>
                <View style={styles.noteHeaderLeft}>
                  <ThemedText style={styles.noteNumber}>{note.deliveryNoteNumber}</ThemedText>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(note.status) }]}>
                    <ThemedText style={styles.statusText}>{getStatusLabel(note.status)}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.noteDate}>{note.date}</ThemedText>
              </View>

              <View style={styles.divider} />

              <View style={styles.noteDetails}>
                <View style={styles.detailsLeft}>
                  <View style={styles.detailRow}>
                    <Ionicons name="person-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{note.customerName}</ThemedText>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons name="business-outline" size={16} color="#666" />
                    <ThemedText style={styles.detailText}>{note.companyName}</ThemedText>
                  </View>
                </View>
                <TouchableOpacity style={styles.viewPdfButton}>
                  <Ionicons name="document-text-outline" size={16} color="#e91e63" />
                  <ThemedText style={styles.viewPdfText}>View PDF</ThemedText>
                </TouchableOpacity>
              </View>

              <View style={styles.noteFooter}>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Items</ThemedText>
                  <ThemedText style={styles.footerValue}>{note.items}</ThemedText>
                </View>
                <View style={styles.footerItem}>
                  <ThemedText style={styles.footerLabel}>Total</ThemedText>
                  <ThemedText style={styles.footerValue}>₹{note.totalAmount.toLocaleString()}</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity
        style={[styles.createButton, { backgroundColor: '#e91e63' }]}
        onPress={handleCreateDeliveryNote}
      >
        <ThemedText style={styles.createButtonText}>MAKE{'\n'}DELIVERY{'\n'}NOTE</ThemedText>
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
  notesList: {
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
  noteCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  noteHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteNumber: {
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
  noteDate: {
    fontSize: 13,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 12,
  },
  noteDetails: {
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
  noteFooter: {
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
