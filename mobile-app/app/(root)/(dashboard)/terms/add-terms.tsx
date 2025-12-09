import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';

type TermType = 'Quotation' | 'Invoice' | 'Purchase Order';

export default function AddTermsScreen() {
  const params = useLocalSearchParams();
  const [isVisible, setIsVisible] = useState(true);
  const [termType, setTermType] = useState<TermType>('Quotation');
  const [termContent, setTermContent] = useState('');

  useEffect(() => {
    // Set the term type based on the tab that was active
    if (params.type === 'Quotation') {
      setTermType('Quotation');
    } else if (params.type === 'Invoice') {
      setTermType('Invoice');
    } else if (params.type === 'PO') {
      setTermType('Purchase Order');
    }
  }, [params.type]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      router.back();
    }, 200);
  };

  const handleAdd = () => {
    if (!termContent.trim()) {
      Alert.alert('Error', 'Please enter terms and conditions');
      return;
    }

    // TODO: Add API call to save terms and conditions
    Alert.alert('Success', 'Terms and conditions added successfully', [
      { text: 'OK', onPress: handleClose },
    ]);
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={handleClose}
        />

        <View style={styles.bottomSheet}>
          {/* Handle Bar */}
          <View style={styles.handleBar} />

          {/* Title */}
          <ThemedText style={styles.title}>Add Terms and condition</ThemedText>

          {/* Type Field */}
          <View style={styles.section}>
            <ThemedText style={styles.label}>TYPE</ThemedText>
            <View style={styles.typeContainer}>
              <ThemedText style={styles.typeText}>{termType}</ThemedText>
            </View>
          </View>

          {/* Terms and Condition Input */}
          <View style={styles.section}>
            <TextInput
              style={styles.textArea}
              placeholder="Terms and condition"
              placeholderTextColor="#999"
              value={termContent}
              onChangeText={setTermContent}
              multiline
              numberOfLines={8}
              textAlignVertical="top"
            />
          </View>

          {/* Add Button */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAdd}
          >
            <ThemedText style={styles.addButtonText}>Add</ThemedText>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#d1d5db',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  typeContainer: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  typeText: {
    fontSize: 15,
    color: '#333',
  },
  textArea: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: '#333',
    minHeight: 150,
  },
  addButton: {
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
