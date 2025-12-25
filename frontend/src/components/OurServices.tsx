import React, { FC } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const OurServices: FC = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Text style={styles.headerIconText}>💼</Text>
          </View>

          <View>
            <Text style={styles.heading}>Our Services</Text>
            <Text style={styles.subHeading}>
              Choose from our business services
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Service Item — UNCHANGED */}
        <View style={styles.serviceCard}>
          <View style={styles.serviceIcon}>
            <Text style={styles.serviceIconText}>📄</Text>
          </View>

          <Text style={styles.serviceTitle}>
            Startup India{'\n'}Registration
          </Text>
        </View>

        {/* CTA Button */}
        <TouchableOpacity activeOpacity={0.85} style={styles.button}>
          <Text style={styles.buttonText}>Explore all services</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default OurServices;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  /* Background */
  wrapper: {
    padding: 16,
    backgroundColor: '#f0fdf4', // soft green background
  },

  /* Main Card */
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 22,

    // Premium shadow
    elevation: 6,
    shadowColor: '#064e3b',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#dcfce7', // green tint
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  headerIconText: {
    fontSize: 22,
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#064e3b', // dark green
  },

  subHeading: {
    fontSize: 14,
    color: '#4d7c0f', // muted green
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: '#bbf7d0',
    marginVertical: 22,
  },

  /* ===== SERVICE CARD (UNCHANGED) ===== */
  serviceCard: {
    alignItems: 'flex-start',
    marginBottom: 32,
  },

  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#ecfeff', // subtle neutral (kept clean)
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  serviceIconText: {
    fontSize: 24,
  },

  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    lineHeight: 22,
  },

  /* CTA Button */
  button: {
    backgroundColor: '#16a34a', // primary green
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',

    elevation: 3,
    shadowColor: '#166534',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
});
