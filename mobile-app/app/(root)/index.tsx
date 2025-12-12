import { useState, useRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  BackHandler,
  ToastAndroid,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import Toast from 'react-native-simple-toast';

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const backPressCount = useRef(0);

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        if (backPressCount.current === 0) {
          backPressCount.current = 1;
          
          // Show toast message
          if (Platform.OS === 'android') {
            ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
          }

          if (Platform.OS === 'ios') {
            // Example using react-native-simple-toast
             Toast.show('Press back again to exit', Toast.SHORT);
          }

          
          // Reset counter after 2 seconds
          setTimeout(() => {
            backPressCount.current = 0;
          }, 2000);
          
          return true; // Prevent default back action
        } else {
          // Second press - exit app
          BackHandler.exitApp();
          return false;
        }
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );

      return () => backHandler.remove();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const discoverItems = [
    { id: 1, title: 'Make Quotation', subtitle: 'Create quotations', icon: 'document-text', route: '/(root)/(discover)/make-quotation/make-quotation' },
    { id: 2, title: 'Quotation List', subtitle: 'Manage all quotations', icon: 'documents', route: '/(root)/(discover)/quotation-list/quotation-list' },
    { id: 3, title: 'Make Invoice', subtitle: 'Create invoices', icon: 'receipt', route: '/(root)/(discover)/make-invoice/make-invoice' },
    { id: 4, title: 'Invoice List', subtitle: 'Manage all invoices', icon: 'receipt', route: '/(root)/(discover)/invoice-list/invoice-list' },
    { id: 5, title: 'Purchase Order', subtitle: 'Manage all purchase orders', icon: 'cart', route: '/(root)/(discover)/purchase-order/purchase-order' },
    { id: 6, title: 'Proforma Invoice', subtitle: 'Manage all proforma invoices', icon: 'document', route: '/(root)/(discover)/proforma-invoice/proforma-invoice' },
    { id: 7, title: 'Delivery Note', subtitle: 'Manage all delivery notes / challans', icon: 'car', route: '/(root)/(discover)/delivery-note/delivery-note' },
    { id: 8, title: 'Receipt', subtitle: 'Manage all receipts', icon: 'card', route: '/(root)/(discover)/receipt/receipt' },
    { id: 9, title: 'Settings', subtitle: 'Manage app settings', icon: 'settings', route: '/(root)/(discover)/settings/settings' },
    { id: 10, title: 'Contact Us', subtitle: 'Get in touch with us', icon: 'mail', route: '/(root)/(discover)/contact-us/contact-us' },
  ];

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={tintColor}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View>
              <ThemedText style={styles.welcomeText}>Welcome</ThemedText>
              <ThemedText style={styles.userName}>{user?.name || 'User'}</ThemedText>
 
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIconButton}>
              <Ionicons name="logo-youtube" size={24} color="#FF0000" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.headerIconButton}
              onPress={() => router.push('/(root)/(discover)/settings/settings' as any)}
            >
              <Ionicons name="settings-outline" size={24} color={iconColor} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Top Navigation */}
        <View style={styles.topNavigation}>
          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(root)/(dashboard)/business/business-info' as any)}>
            <View style={[styles.navIconContainer, { backgroundColor: '#f5f5f5' }]}>
              <Ionicons name="business" size={28} color="#333" />
            </View>
            <ThemedText style={styles.navLabel}>BUSINESS</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(root)/(dashboard)/customer/customers' as any)}>
            <View style={[styles.navIconContainer, { backgroundColor: '#f5f5f5' }]}>
              <Ionicons name="person" size={28} color="#333" />
            </View>
            <ThemedText style={styles.navLabel}>CUSTOMER</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(root)/(dashboard)/product/products' as any)}>
            <View style={[styles.navIconContainer, { backgroundColor: '#f5f5f5' }]}>
              <Ionicons name="cube" size={28} color="#333" />
            </View>
            <ThemedText style={styles.navLabel}>PRODUCT</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => router.push('/(root)/(dashboard)/terms/terms' as any)}>
            <View style={[styles.navIconContainer, { backgroundColor: '#f5f5f5' }]}>
              <Ionicons name="calendar" size={28} color="#333" />
            </View>
            <ThemedText style={styles.navLabel}>TERMS</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Discover Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Discover</ThemedText>
          <View style={styles.discoverGrid}>
            {discoverItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.discoverCard}
                onPress={() => item.route && router.push(item.route as any)}
              >
                <View style={[styles.discoverIconContainer, { backgroundColor: '#333' }]}>
                  <Ionicons name={item.icon as any} size={24} color="#fff" />
                </View>
                <ThemedText style={styles.discoverTitle}>{item.title}</ThemedText>
                <ThemedText style={styles.discoverSubtitle}>{item.subtitle}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
    opacity: 0.8,
  },
  companyText: {
    fontSize: 14,
    opacity: 0.6,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 20,
    marginBottom: 10,
  },
  navItem: {
    alignItems: 'center',
    gap: 8,
  },
  navIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  discoverGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  discoverCard: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  discoverIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  discoverTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  discoverSubtitle: {
    fontSize: 12,
    opacity: 0.6,
    lineHeight: 16,
  },
});
