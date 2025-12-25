import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
  StatusBar,
} from 'react-native';

interface ServiceItem {
  id: string;
  title: string;
}

/* 🔥 Service List — 30 ITEMS */
const SERVICES: ServiceItem[] = [
  { id: '1', title: '12A Registration' },
  { id: '2', title: '80G Registration' },
  { id: '3', title: '80IAC Tax Benefit Application' },
  { id: '4', title: 'AD Code Linking with ICEGATE' },
  { id: '5', title: 'ADT-1 Filing' },
  { id: '6', title: 'AOC-4 Annual Return Filing' },
  { id: '7', title: 'APEDA Registration' },
  { id: '8', title: 'Additional Place of Business for GST' },
  { id: '9', title: 'Advance Tax Filing' },
  { id: '10', title: 'Agreement Drafting' },
  { id: '11', title: 'Agreement Notarization' },
  { id: '12', title: 'Articles of Association (AoA) Change' },
  { id: '13', title: 'Attorney Addition for Trademark' },
  { id: '14', title: 'Attorney Appointment' },
  { id: '15', title: 'Ayush License' },
  { id: '16', title: 'Bank Account Opening Support' },
  { id: '17', title: 'Company Incorporation' },
  { id: '18', title: 'DIR-3 KYC Filing' },
  { id: '19', title: 'Digital Signature Certificate (DSC)' },
  { id: '20', title: 'EPF Registration' },
  { id: '21', title: 'ESI Registration' },
  { id: '22', title: 'FSSAI License' },
  { id: '23', title: 'GST Registration' },
  { id: '24', title: 'GST Return Filing' },
  { id: '25', title: 'Import Export Code (IEC)' },
  { id: '26', title: 'LLP Registration' },
  { id: '27', title: 'MSME / Udyam Registration' },
  { id: '28', title: 'Private Limited Company Registration' },
  { id: '29', title: 'Trademark Registration' },
  { id: '30', title: 'Startup India Registration' },
];

/* 🎨 Premium Color Palette */
const CARD_COLORS = [
  '#ECFDF5',
  '#EFF6FF',
  '#FFF7ED',
  '#FDF2F8',
  '#F0FDFA',
  '#EEF2FF',
  '#FAF5FF',
  '#FFFBEB',
];

const ICON_BG = [
  '#10B981',
  '#3B82F6',
  '#F97316',
  '#EC4899',
  '#14B8A6',
  '#6366F1',
  '#A855F7',
  '#F59E0B',
];

const AllServicesScreen: React.FC = () => {
  const [search, setSearch] = useState('');

  const filteredServices = SERVICES.filter(service =>
    service.title.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem: ListRenderItem<ServiceItem> = ({ item, index }) => {
    const bgColor = CARD_COLORS[index % CARD_COLORS.length];
    const iconColor = ICON_BG[index % ICON_BG.length];

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.card, { backgroundColor: bgColor }]}
      >
        <View style={[styles.iconBox, { backgroundColor: iconColor }]}>
          <Text style={styles.icon}>📄</Text>
        </View>

        <Text style={styles.cardText} numberOfLines={2}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* 🔍 Search */}
      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="Search services..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* 🧩 Services Grid */}
      <FlatList
        data={filteredServices}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        numColumns={3}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default AllServicesScreen;

/* 🎯 Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  /* Search */
  searchWrapper: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  searchInput: {
    height: 48,
    fontSize: 14,
    color: '#111827',
  },

  /* Grid */
  row: {
    justifyContent: 'space-between',
  },

  listContent: {
    paddingBottom: 30,
  },

  /* Card */
  card: {
    width: '31%',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 22,

    /* Premium Shadow */
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },

  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  icon: {
    fontSize: 26,
    color: '#FFFFFF',
  },

  cardText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 16,
  },
});
