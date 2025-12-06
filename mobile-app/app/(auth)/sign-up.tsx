import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useAuth } from '@/contexts/AuthContext';

export default function SignUpScreen() {
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [department, setDepartment] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const backgroundColor = useThemeColor({}, 'background');
  const textColor = useThemeColor({}, 'text');
  const tintColor = useThemeColor({}, 'tint');
  const iconColor = useThemeColor({}, 'icon');

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!employeeId.trim()) {
      newErrors.employeeId = 'Employee ID is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await register({
        name: fullName.trim(),
        email: email.trim(),
        password,
        employeeId: employeeId.trim(),
        phoneNumber: phoneNumber.trim() || undefined,
        department: department.trim() || undefined,
      });

      // Registration successful - AuthContext will handle state update
      Alert.alert(
        'Success',
        `Welcome to ST HVAC! Your account has been created successfully.`,
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(root)' as any),
          },
        ]
      );
    } catch (error: any) {
      // Registration failed
      Alert.alert(
        'Registration Failed',
        error.message || 'Unable to create account. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = () => {
    router.push('/(auth)/sign-in');
  };

  const renderError = (field: string) => {
    if (errors[field]) {
      return (
        <ThemedText style={[styles.errorText, { color: '#E53E3E' }]}>
          {errors[field]}
        </ThemedText>
      );
    }
    return null;
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <View style={[styles.logoPlaceholder, { backgroundColor: tintColor }]}>
              <Ionicons name="snow-outline" size={60} color="#fff" />
            </View>
            <ThemedText type="title" style={styles.appName}>
              ST HVAC
            </ThemedText>
            <ThemedText style={styles.tagline}>
              Heating, Ventilation & Air Conditioning
            </ThemedText>
          </View>

          {/* Sign Up Form */}
          <View style={styles.formContainer}>
            <ThemedText type="subtitle" style={styles.welcomeText}>
              Create Account
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Join us to get started
            </ThemedText>

            {/* Full Name Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: errors.fullName ? '#E53E3E' : iconColor,
                    },
                  ]}
                  placeholder="Full Name"
                  placeholderTextColor={iconColor}
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </View>
              {renderError('fullName')}
            </View>

            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: errors.email ? '#E53E3E' : iconColor,
                    },
                  ]}
                  placeholder="Email Address"
                  placeholderTextColor={iconColor}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {renderError('email')}
            </View>

            {/* Employee ID Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="id-card-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: errors.employeeId ? '#E53E3E' : iconColor,
                    },
                  ]}
                  placeholder="Employee ID"
                  placeholderTextColor={iconColor}
                  value={employeeId}
                  onChangeText={setEmployeeId}
                  autoCapitalize="none"
                />
              </View>
              {renderError('employeeId')}
            </View>

            {/* Phone Number Input (Optional) */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="call-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: iconColor,
                    },
                  ]}
                  placeholder="Phone Number (Optional)"
                  placeholderTextColor={iconColor}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Department Input (Optional) */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="business-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: iconColor,
                    },
                  ]}
                  placeholder="Department (Optional)"
                  placeholderTextColor={iconColor}
                  value={department}
                  onChangeText={setDepartment}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: errors.password ? '#E53E3E' : iconColor,
                    },
                  ]}
                  placeholder="Password"
                  placeholderTextColor={iconColor}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={iconColor}
                  />
                </TouchableOpacity>
              </View>
              {renderError('password')}
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputWrapper}>
              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={iconColor}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: textColor,
                      borderColor: errors.confirmPassword
                        ? '#E53E3E'
                        : iconColor,
                    },
                  ]}
                  placeholder="Confirm Password"
                  placeholderTextColor={iconColor}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={
                      showConfirmPassword ? 'eye-outline' : 'eye-off-outline'
                    }
                    size={20}
                    color={iconColor}
                  />
                </TouchableOpacity>
              </View>
              {renderError('confirmPassword')}
            </View>

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: agreedToTerms
                      ? tintColor
                      : 'transparent',
                    borderColor: errors.terms ? '#E53E3E' : iconColor,
                  },
                ]}
                onPress={() => setAgreedToTerms(!agreedToTerms)}
              >
                {agreedToTerms && (
                  <Ionicons name="checkmark" size={16} color="#fff" />
                )}
              </TouchableOpacity>
              <View style={styles.termsTextContainer}>
                <ThemedText style={styles.termsText}>
                  I agree to the{' '}
                  <ThemedText
                    style={[styles.termsLink, { color: tintColor }]}
                  >
                    Terms of Service
                  </ThemedText>
                  {' '}and{' '}
                  <ThemedText
                    style={[styles.termsLink, { color: tintColor }]}
                  >
                    Privacy Policy
                  </ThemedText>
                </ThemedText>
              </View>
            </View>
            {renderError('terms')}

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[
                styles.signUpButton,
                {
                  backgroundColor: tintColor,
                  opacity: isLoading ? 0.7 : 1,
                },
              ]}
              onPress={handleSignUp}
              disabled={isLoading}
            >
              <ThemedText style={styles.signUpButtonText}>
                {isLoading ? 'Creating Account...' : 'Sign Up'}
              </ThemedText>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={[styles.divider, { backgroundColor: iconColor }]} />
              <ThemedText style={styles.dividerText}>or</ThemedText>
              <View style={[styles.divider, { backgroundColor: iconColor }]} />
            </View>

            {/* Social Sign Up Buttons */}
            <View style={styles.socialContainer}>
              <TouchableOpacity
                style={[styles.socialButton, { borderColor: iconColor }]}
              >
                <Ionicons name="logo-google" size={24} color={textColor} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.socialButton, { borderColor: iconColor }]}
              >
                <Ionicons name="logo-apple" size={24} color={textColor} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.socialButton, { borderColor: iconColor }]}
              >
                <Ionicons name="logo-facebook" size={24} color={textColor} />
              </TouchableOpacity>
            </View>

            {/* Sign In Link */}
            <View style={styles.signInContainer}>
              <ThemedText style={styles.signInText}>
                Already have an account?{' '}
              </ThemedText>
              <TouchableOpacity onPress={handleSignIn}>
                <ThemedText style={[styles.signInLink, { color: tintColor }]}>
                  Sign In
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    marginBottom: 8,
  },
  tagline: {
    opacity: 0.7,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  welcomeText: {
    marginBottom: 8,
  },
  subtitle: {
    opacity: 0.7,
    marginBottom: 32,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 48,
    fontSize: 16,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
  },
  errorText: {
    fontSize: 12,
    marginLeft: 16,
    marginTop: 4,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  termsTextContainer: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  termsLink: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  signUpButton: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 16,
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    opacity: 0.7,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  signInText: {
    opacity: 0.7,
  },
  signInLink: {
    fontWeight: '600',
  },
});
