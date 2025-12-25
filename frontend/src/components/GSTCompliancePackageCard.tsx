import React, { FC } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const GSTCompliancePackageCard: FC = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>

        {/* Header */}
        <Text style={styles.sectionTitle}>GST Compliance Packages</Text>

        <View style={styles.packageBox}>
          <Text style={styles.packageTitle}>
            GST Compliance Package for Businesses
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>Most Popular</Text>
          </View>

          <Text style={styles.description}>
            Complete GST compliance solution covering monthly, quarterly,
            and annual GST filings with expert support.
          </Text>

          {/* Features */}
          <View style={styles.features}>
            <Text style={styles.featuresTitle}>Key Features</Text>

            <View style={styles.featureItem}>
              <Text style={styles.check}>✔</Text>
              <Text style={styles.featureText}>
                GST Registration & Profile Setup
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.check}>✔</Text>
              <Text style={styles.featureText}>
                GSTR-1 Monthly / Quarterly Return Filing
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.check}>✔</Text>
              <Text style={styles.featureText}>
                GSTR-3B Monthly Return Filing
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.check}>✔</Text>
              <Text style={styles.featureText}>
                Annual GST Return (GSTR-9)
              </Text>
            </View>

            <Text style={styles.moreFeatures}>+10 more GST services</Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.footerRow}>
              <Text style={styles.quoteText}>Get Custom Quote</Text>
              <Text style={styles.days}>⏱ 30 days</Text>
            </View>

            <TouchableOpacity activeOpacity={0.9} style={styles.button}>
              <Text style={styles.buttonText}>Request Quote</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </View>
  );
};

export default GSTCompliancePackageCard;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  /* Page background */
  wrapper: {
    padding: 16,
    backgroundColor: '#f0fdf4',
  },

  /* Outer card */
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,

    elevation: 5,
    shadowColor: '#064e3b',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#065f46',
    marginBottom: 12,
  },

  packageBox: {
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
  },

  packageTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#022c22',
    marginBottom: 6,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dcfce7',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },

  description: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
    marginBottom: 16,
  },

  features: {
    marginBottom: 16,
  },

  featuresTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#064e3b',
    marginBottom: 10,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },

  check: {
    color: '#16a34a',
    marginRight: 8,
    fontSize: 12,
    marginTop: 2,
  },

  featureText: {
    fontSize: 12,
    color: '#475569',
    flex: 1,
    lineHeight: 18,
  },

  moreFeatures: {
    marginTop: 8,
    fontSize: 12,
    color: '#15803d',
    fontWeight: '700',
  },

  footer: {
    borderTopWidth: 1,
    borderColor: '#dcfce7',
    paddingTop: 14,
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  quoteText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#022c22',
  },

  days: {
    fontSize: 12,
    color: '#4d7c0f',
    fontWeight: '600',
  },

  button: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',

    elevation: 3,
    shadowColor: '#166534',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
