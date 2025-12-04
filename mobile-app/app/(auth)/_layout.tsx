import { Stack, Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function AuthLayout() {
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

  // If user is already authenticated, redirect to home
  if (isAuthenticated) {
    return <Redirect href="/(root)" />;
  }

  // Show auth screens
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
    </Stack>
  );
}
