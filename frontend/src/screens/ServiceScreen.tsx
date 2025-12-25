import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ServiceScreen: React.FC = () => {
  const navigation = useNavigation<any>(); // ✅ no RootStackParamList

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ECFDF5" />

      <View style={styles.card}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <Text style={styles.iconFallback}>🧳</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>No Active Services Found</Text>

        {/* Description */}
        <Text style={styles.subtitle}>
          You haven’t added any services yet.
          Start by adding your first service to continue.
        </Text>

        {/* CTA */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('AllServices')}
        >
          <Text style={styles.buttonText}>＋ Add Service</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ServiceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    paddingVertical: 42,
    paddingHorizontal: 24,
    alignItems: 'center',
  },

  iconWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },

  iconFallback: {
    fontSize: 36,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#065F46',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },

  button: {
    backgroundColor: '#047857',
    paddingVertical: 14,
    paddingHorizontal: 44,
    borderRadius: 14,
    elevation: 6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
