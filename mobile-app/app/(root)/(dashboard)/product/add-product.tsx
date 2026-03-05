import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function AddProductScreen() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [unitOfMeasure, setUnitOfMeasure] = useState('');
  const [gst, setGst] = useState('');
  const [description, setDescription] = useState('');
  const [hsn, setHsn] = useState('');

  const textColor = useThemeColor({}, 'text');

  const handleAddProduct = () => {
    if (!productName || !price || !gst) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    // Add product logic here
    Alert.alert('Success', 'Product added successfully', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={textColor} />
        </TouchableOpacity>
        <ThemedText style={styles.headerTitle}>Add Product</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Product Name */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Product Name"
              placeholderTextColor="#999"
              value={productName}
              onChangeText={setProductName}
            />
          </View>

          {/* Price */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Price"
              placeholderTextColor="#999"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>

          {/* Unit of Measure */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Unit Of Measure(SET, KG etc.)"
              placeholderTextColor="#999"
              value={unitOfMeasure}
              onChangeText={setUnitOfMeasure}
            />
          </View>

          {/* GST */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="GST"
              placeholderTextColor="#999"
              value={gst}
              onChangeText={setGst}
              keyboardType="numeric"
            />
            <ThemedText style={styles.percentSymbol}>%</ThemedText>
          </View>

          {/* Description */}
          <View style={[styles.inputContainer, styles.textAreaContainer]}>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description"
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* HSN */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="HSN"
              placeholderTextColor="#999"
              value={hsn}
              onChangeText={setHsn}
            />
          </View>
        </ScrollView>

        {/* Add Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddProduct}
          >
            <ThemedText style={styles.addButtonText}>Add</ThemedText>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  placeholder: {
    width: 40,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 80,
  },
  inputContainer: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  percentSymbol: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  textAreaContainer: {
    minHeight: 100,
    alignItems: 'flex-start',
  },
  textArea: {
    minHeight: 80,
    paddingTop: 0,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 28,
    backgroundColor: 'transparent',
  },
  addButton: {
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
