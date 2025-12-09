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
      <Stack.Screen name="(dashboard)/business/business-info" />
      <Stack.Screen name="(discover)/settings/profile" />
      <Stack.Screen name="(discover)/settings/settings" />
      <Stack.Screen name="(dashboard)/customer/customers" />
      <Stack.Screen name="(dashboard)/customer/add-customer" />
      <Stack.Screen name="(dashboard)/product/products" />
      <Stack.Screen name="(dashboard)/product/add-product" />
      <Stack.Screen name="(dashboard)/terms/terms" />
      <Stack.Screen name="(dashboard)/terms/add-terms" />
      <Stack.Screen name="(discover)/contact-us/contact-us" />
      <Stack.Screen name="(discover)/delivery-note/delivery-note" />
      <Stack.Screen name="(discover)/delivery-note/make-delivery-note" />
      <Stack.Screen name="(discover)/receipt/receipt" />
      <Stack.Screen name="(discover)/receipt/make-receipt" />
      <Stack.Screen name="(discover)/receipt/add-payment-info" />
      <Stack.Screen name="(discover)/purchase-order/purchase-order" />
      <Stack.Screen name="(discover)/proforma-invoice/make-proforma-invoice" />
      <Stack.Screen name="(discover)/purchase-order/make-purchase-order" />
      <Stack.Screen name="(discover)/proforma-invoice/proforma-invoice" />
      <Stack.Screen name="(discover)/make-quotation/make-quotation" />
      <Stack.Screen name="(discover)/quotation-list/quotation-list" />
      <Stack.Screen name="(discover)/make-invoice/make-invoice" />
      <Stack.Screen name="(discover)/invoice-list/invoice-list" />
    </Stack>
  );
}
