import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to auth by default, the auth layout will handle checking if user is authenticated
  return <Redirect href="/(auth)/sign-in" />;
}
