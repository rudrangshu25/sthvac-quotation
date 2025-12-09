import { Stack, Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function RootLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  const tintColor = useThemeColor({}, 'tint');

  // Show loading spinner while checking auth status
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={tintColor} />
      </View>
    );
  }

  // If user is not authenticated, redirect to sign-in
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  // Show protected screens
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="buisness-info" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="customers" />
      <Stack.Screen name="add-customer" />
      <Stack.Screen name="products" />
      <Stack.Screen name="add-product" />
      <Stack.Screen name="terms" />
      <Stack.Screen name="add-terms" />
      <Stack.Screen name="contact-us" />
      <Stack.Screen name="delivery-note" />
      <Stack.Screen name="make-delivery-note" />
      <Stack.Screen name="receipt" />
      <Stack.Screen name="make-receipt" />
      <Stack.Screen name="add-payment-info" />
      <Stack.Screen name="purchase-order" />
      <Stack.Screen name="add-performa-invoice" />
      <Stack.Screen name="make-purchase-order" />
      <Stack.Screen name="proforma" />
      <Stack.Screen name="make-quotation" />
      <Stack.Screen name="quotation-list" />
      <Stack.Screen name="make-invoice" />
      <Stack.Screen name="invoice-list" />
    </Stack>
  );
}
