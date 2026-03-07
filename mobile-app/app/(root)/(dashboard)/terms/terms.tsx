import { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface TermsAndCondition {
  id: string;
  type: 'Quotation' | 'Invoice' | 'PO';
  content: string;
}

type TabType = 'Quotation' | 'Invoice' | 'PO';

export default function TermsAndConditionsScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('Quotation');
  const [terms, setTerms] = useState<TermsAndCondition[]>([
    // Sample data - replace with actual data from backend
  ]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [termContent, setTermContent] = useState('');

  const textColor = useThemeColor({}, 'text');
  const iconColor = useThemeColor({}, 'icon');
  const tintColor = useThemeColor({}, 'tint');

  const filteredTerms = terms.filter((term) => term.type === activeTab);

  const handleAddTerms = () => {
    setTermContent('');
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const handleAdd = () => {
    if (!termContent.trim()) {
      Alert.alert('Error', 'Please enter terms and conditions');
      return;
    }
    // TODO: Add API call to save terms and conditions
    Alert.alert('Success', 'Terms and conditions added successfully', [
      { text: 'OK', onPress: handleCloseModal },
    ]);
  };

  const handleDeleteTerm = (id: string) => {
    Alert.alert(
      'Delete Term',
      'Are you sure you want to delete this term?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setTerms(terms.filter((term) => term.id !== id));
          },
        },
      ]
    );
  };

  const renderTab = (tab: TabType) => {
    const isActive = activeTab === tab;
    return (
      <TouchableOpacity
        key={tab}
        style={[
          styles.tab,
          isActive && { borderBottomColor: tintColor, borderBottomWidth: 2 },
        ]}
        onPress={() => setActiveTab(tab)}
      >
        <ThemedText
          style={[
            styles.tabText,
            { color: isActive ? tintColor : iconColor },
          ]}
        >
          {tab}
        </ThemedText>
      </TouchableOpacity>
    );
  };

  const renderTermItem = (term: TermsAndCondition) => (
    <View key={term.id} style={styles.termCard}>
      <View style={styles.termContent}>
        <ThemedText style={styles.termText} numberOfLines={3}>
          {term.content}
        </ThemedText>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteTerm(term.id)}
      >
        <Ionicons name="trash-outline" size={20} color="#E53E3E" />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={80} color={iconColor} />
      <ThemedText style={[styles.emptyText, { color: iconColor }]}>
        You don't have any terms and conditions
      </ThemedText>
    </View>
  );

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
        <ThemedText style={styles.headerTitle}>Terms and Conditions</ThemedText>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color={textColor} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {renderTab('Quotation')}
        {renderTab('Invoice')}
        {renderTab('PO')}
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredTerms.length === 0 ? (
          renderEmptyState()
        ) : (
          filteredTerms.map(renderTermItem)
        )}
      </ScrollView>

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddTerms}
      >
        <ThemedText style={styles.addButtonText}>ADD{'\n'}TERMS</ThemedText>
      </TouchableOpacity>

      {/* Add Terms Modal */}
      <Modal
        visible={isModalVisible}
        transparent
        animationType="slide"
        onRequestClose={handleCloseModal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalContainer}
        >
          <TouchableOpacity
            style={styles.backdrop}
            activeOpacity={1}
            onPress={handleCloseModal}
          />
          <View style={styles.bottomSheet}>
            {/* Handle Bar */}
            <View style={styles.handleBar} />

            {/* Title */}
            <ThemedText style={styles.modalTitle}>Add Terms and condition</ThemedText>

            {/* Type Field */}
            <View style={styles.modalSection}>
              <ThemedText style={styles.modalLabel}>TYPE</ThemedText>
              <View style={styles.typeContainer}>
                <ThemedText style={styles.typeText}>
                  {activeTab === 'PO' ? 'Purchase Order' : activeTab}
                </ThemedText>
              </View>
            </View>

            {/* Terms Input */}
            <View style={styles.modalSection}>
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
            <TouchableOpacity style={styles.modalAddButton} onPress={handleAdd}>
              <ThemedText style={styles.modalAddButtonText}>Add</ThemedText>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: "#fff",
  },
  backButton: {
    padding: 8,
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabText: {
    fontSize: 15,
    fontWeight: "500",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  termCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  termContent: {
    flex: 1,
    marginRight: 12,
  },
  termText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },
  deleteButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: "center",
  },
  addButton: {
    position: "absolute",
    bottom: 50,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 35,
    backgroundColor: "#E91E63",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 16,
  },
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
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
    color: '#333',
  },
  modalSection: {
    marginBottom: 20,
  },
  modalLabel: {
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
  modalAddButton: {
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
