import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { customerApi } from '@/api/customerApi';
import type { Customer } from '@/types/customer.types';

export default function CustomerListScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const tintColor = useThemeColor({}, 'tint');
  const cardBackground = '#ffffff';

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const res = await customerApi.getAll({ page: 1, limit: 100 });
      setCustomers(res.data.data);
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Failed to load customers');
    } finally {
      setIsLoading(false);
    }
  };

  // Refresh list every time the screen comes into focus (e.g. after adding)
  useFocusEffect(
    useCallback(() => {
      if (!searchQuery.trim()) {
        fetchCustomers();
      }
    }, [searchQuery])
  );

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.trim()) {
        try {
          setIsSearching(true);
          const res = await customerApi.search(searchQuery.trim(), { page: 1, limit: 100 });
          setCustomers(res.data.data);
        } catch {
          // fall back silently
        } finally {
          setIsSearching(false);
        }
      } else {
        fetchCustomers();
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleAddCustomer = () => {
    router.push('/(root)/(dashboard)/customer/add-customer');
  };

  const handleEditCustomer = (customer: Customer) => {
    Alert.alert('Edit Customer', `Edit ${customer.name}`);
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
        <ThemedText style={styles.headerTitle}>Customer List</ThemedText>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="swap-vertical" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Name OR Company Name"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {(isSearching) && <ActivityIndicator size="small" color={tintColor} />}
      </View>

      {/* Customer List */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={tintColor} />
        </View>
      ) : (
        <FlatList
          data={customers}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.scrollContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>No customers found</ThemedText>
            </View>
          }
          renderItem={({ item }) => (
            <View key={item._id} style={[styles.customerCard, { backgroundColor: cardBackground }]}>
              <View style={styles.customerInfo}>
                <ThemedText style={styles.customerName}>{item.name}</ThemedText>
                {item.companyName ? (
                  <ThemedText style={styles.customerCompany}>{item.companyName}</ThemedText>
                ) : null}
                <ThemedText style={styles.customerPhone}>{item.mobile}</ThemedText>
                <ThemedText style={styles.customerEmail}>{item.email}</ThemedText>
              </View>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleEditCustomer(item)}
              >
                <View style={[styles.editIconContainer, { backgroundColor: '#333' }]}>
                  <Ionicons name="create-outline" size={20} color="#fff" />
                </View>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: '#e91e63' }]}
        onPress={handleAddCustomer}
      >
        <ThemedText style={styles.addButtonText}>ADD{'\n'}CUSTOMER</ThemedText>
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
  scrollContent: {
    paddingHorizontal: 16,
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
  },
  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  customerCompany: {
    fontSize: 15,
    color: '#666',
    marginBottom: 4,
  },
  customerPhone: {
    fontSize: 14,
    color: '#999',
  },
  customerEmail: {
    fontSize: 13,
    color: '#bbb',
    marginTop: 2,
  },
  editButton: {
    padding: 4,
  },
  editIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 50,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
});
