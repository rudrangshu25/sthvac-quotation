import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function ContactUsScreen() {
  const iconColor = useThemeColor({}, 'icon');

  const handleWhatsApp = () => {
    const phoneNumber = "918240792802";
    const message = 'Hello, I need help with problems related to Quotation Maker App.';
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    Linking.openURL(url).catch(() => {
      alert('Make sure WhatsApp is installed on your device');
    });
  };

  const handleCall = () => {
    Linking.openURL("tel:+918240792802");
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@quotationmaker.app');
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: "#fff" }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Contact Us</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Content */}
        <View style={styles.content}>
          {/* Left Side - Text Content */}
          <View style={styles.leftContent}>
            <ThemedText style={styles.mainHeading}>
              Get in touch if you need help with a project
            </ThemedText>

            <ThemedText style={styles.description}>
              For any custom requirement or any issues related to the app,
              Please contact us.
            </ThemedText>

            {/* Support PIN Button */}
            <TouchableOpacity style={styles.supportButton}>
              <ThemedText style={styles.supportButtonText}>
                Support PIN : 465658
              </ThemedText>
            </TouchableOpacity>

            {/* Let's Chat Button */}
            <TouchableOpacity
              style={styles.chatButton}
              onPress={handleWhatsApp}
            >
              <ThemedText style={styles.chatButtonText}>Let's Chat</ThemedText>
              <Ionicons
                name="logo-whatsapp"
                size={24}
                color="#fff"
                style={styles.whatsappIcon}
              />
            </TouchableOpacity>

            {/* Company Info */}
            <View style={styles.companyInfo}>
              <ThemedText style={styles.companyName}>
                Quotation Maker
              </ThemedText>

              {/* Phone */}
              <TouchableOpacity style={styles.contactItem} onPress={handleCall}>
                <Ionicons name="call" size={20} color={iconColor} />
                <ThemedText style={styles.contactText}>
                  +918240792802
                </ThemedText>
              </TouchableOpacity>

              {/* Email */}
              <TouchableOpacity
                style={styles.contactItem}
                onPress={handleEmail}
              >
                <Ionicons name="mail" size={20} color={iconColor} />
                <ThemedText style={styles.contactText}>
                  support@quotationmaker.app
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Right Side - Illustration */}
          <View style={styles.rightContent}>
            <View style={styles.illustrationContainer}>
              {/* Phone Mockup */}
              <View style={styles.phoneMockup}>
                <View style={styles.phoneNotch} />
                <View style={styles.phoneScreen}>
                  <ThemedText style={styles.phoneTitle}>
                    Get in touch
                  </ThemedText>
                  <View style={styles.phoneLine} />
                  <View style={styles.phoneLine} />
                  <View style={styles.phoneLine} />
                  <View style={styles.phoneButton} />
                </View>
              </View>

              {/* Person Illustration */}
              <View style={styles.personContainer}>
                <View style={styles.personHead} />
                <View style={styles.personBody} />
                <View style={styles.personArm} />
              </View>

              {/* Plant Decoration */}
              <View style={styles.plantContainer}>
                <View style={styles.leaf} />
                <View style={[styles.leaf, styles.leaf2]} />
                <View style={styles.pot} />
              </View>
            </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    elevation: 4,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  leftContent: {
    flex: 1,
    marginBottom: 40,
  },
  mainHeading: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 30,
  },
  supportButton: {
    backgroundColor: '#7C9885',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  supportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  chatButton: {
    backgroundColor: '#000',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 40,
  },
  chatButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  whatsappIcon: {
    marginLeft: 8,
  },
  companyInfo: {
    marginTop: 20,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 12,
  },
  rightContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  illustrationContainer: {
    width: 300,
    height: 300,
    position: 'relative',
  },
  phoneMockup: {
    width: 140,
    height: 280,
    backgroundColor: '#333',
    borderRadius: 20,
    padding: 4,
    position: 'absolute',
    top: 20,
    left: 80,
    zIndex: 2,
  },
  phoneNotch: {
    width: 60,
    height: 20,
    backgroundColor: '#000',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignSelf: 'center',
  },
  phoneScreen: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 16,
    marginTop: 4,
  },
  phoneTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  phoneLine: {
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 4,
    marginBottom: 8,
  },
  phoneButton: {
    height: 24,
    backgroundColor: '#333',
    borderRadius: 4,
    marginTop: 12,
  },
  personContainer: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    zIndex: 3,
  },
  personHead: {
    width: 40,
    height: 40,
    backgroundColor: '#FFD4A3',
    borderRadius: 20,
    marginBottom: 4,
  },
  personBody: {
    width: 50,
    height: 80,
    backgroundColor: '#4A90A4',
    borderRadius: 25,
  },
  personArm: {
    width: 30,
    height: 60,
    backgroundColor: '#4A90A4',
    borderRadius: 15,
    position: 'absolute',
    right: -10,
    top: 50,
    transform: [{ rotate: '45deg' }],
  },
  plantContainer: {
    position: 'absolute',
    left: 20,
    bottom: 40,
    zIndex: 1,
  },
  leaf: {
    width: 30,
    height: 40,
    backgroundColor: '#7C9885',
    borderRadius: 20,
    marginBottom: -10,
  },
  leaf2: {
    transform: [{ rotate: '30deg' }],
    marginLeft: 10,
  },
  pot: {
    width: 40,
    height: 30,
    backgroundColor: '#8B7355',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    marginTop: 5,
  },
});
