import React, { FC } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

const NeedExpertHelpCard: FC = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>

        {/* Left Content */}
        <View style={styles.left}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Expert Support</Text>
          </View>

          <Text style={styles.title}>Need Expert Help?</Text>
          <Text style={styles.subtitle}>
            Get personalized guidance from certified experts
          </Text>

          <View style={styles.featureRow}>
            <Text style={styles.check}>✔</Text>
            <Text style={styles.featureText}>
              Free 1:1 call with expert
            </Text>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.check}>✔</Text>
            <Text style={styles.featureText}>
              Personalized guidance
            </Text>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.check}>✔</Text>
            <Text style={styles.featureText}>
              Quick response
            </Text>
          </View>
        </View>

        {/* Right Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={require('../assets/slider/slide1.jpg')}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

      </View>

      {/* CTA Button */}
      <TouchableOpacity activeOpacity={0.9} style={styles.button}>
        <Text style={styles.buttonText}>📞 Request Callback</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NeedExpertHelpCard;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  wrapper: {
    padding: 16,
    backgroundColor: '#f0fdf4',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 18,
    alignItems: 'center',

    elevation: 6,
    shadowColor: '#064e3b',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
  },

  left: {
    flex: 1,
    paddingRight: 12,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dcfce7',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },

  title: {
    fontSize: 19,
    fontWeight: '800',
    color: '#065f46',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 14,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  check: {
    color: '#16a34a',
    marginRight: 8,
    fontSize: 14,
  },

  featureText: {
    fontSize: 13,
    color: '#334155',
  },

  imageWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#bbf7d0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
  },

  image: {
    width: 86,
    height: 86,
    borderRadius: 43,
  },

  button: {
    marginTop: 16,
    backgroundColor: '#16a34a',
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: 'center',

    elevation: 4,
    shadowColor: '#166534',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
