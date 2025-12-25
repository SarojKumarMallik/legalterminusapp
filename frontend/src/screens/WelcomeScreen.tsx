import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type RoleType = 'Admin' | 'Staff' | 'User';

const COLORS = {
  primary: '#2FA84F',
  primaryLight: '#EAF7EE',
  textDark: '#1F1F1F',
  textGray: '#8F8F8F',
  border: '#E6E6E6',
  background: '#FFFFFF'
};

const icons = {
  Admin: require('../assets/icons/admin.png'),
  Staff: require('../assets/icons/staff.png'),
  User: require('../assets/icons/user.png')
};

const WelcomeScreen = ({ navigation }: any) => {
  const [selectedRole, setSelectedRole] = useState<RoleType>('Admin');

  const RoleCard = ({ role }: { role: RoleType }) => {
    const isSelected = selectedRole === role;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setSelectedRole(role)}
        style={[
          styles.roleCard,
          isSelected && styles.roleCardSelected
        ]}
      >
        <View
          style={[
            styles.iconWrapper,
            isSelected && styles.iconWrapperSelected
          ]}
        >
          <Image
            source={icons[role]}
            style={[
              styles.icon,
              { tintColor: isSelected ? COLORS.primary : COLORS.textGray }
            ]}
          />
        </View>

        <Text
          style={[
            styles.roleText,
            isSelected && styles.roleTextSelected
          ]}
        >
          {role}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* Logo */}
        <Image
          source={require('../assets/schoolvoice.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Header */}
        <Text style={styles.title}>Welcome 👋</Text>
        <Text style={styles.subtitle}>
          Select your role to continue
        </Text>

        {/* Roles */}
        <View style={styles.roleContainer}>
          <RoleCard role="Admin" />
          <RoleCard role="Staff" />
          <RoleCard role="User" />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('Login', { role: selectedRole })
          }
          style={styles.buttonWrapper}
        >
          <LinearGradient
            colors={['#34C759', '#2FA84F']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.continueButton}
          >
            <Text style={styles.continueText}>
              Continue as {selectedRole}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Support</Text>
          <Text style={styles.footerText}>Privacy</Text>
          <Text style={styles.footerText}>Terms</Text>
        </View>

        <Text style={styles.copyright}>
          © 2025 Legal Terminus
        </Text>

      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

/* ================== STYLES ================== */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background
  },

  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 40
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 16
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textDark
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textGray,
    marginTop: 6
  },

  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 36
  },

  roleCard: {
    width: '30%',
    height: 135,
    borderRadius: 18,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 6
  },

  roleCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight
  },

  iconWrapper: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F4F4F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },

  iconWrapperSelected: {
    backgroundColor: '#DFF3E6'
  },

  icon: {
    width: 26,
    height: 26
  },

  roleText: {
    fontSize: 14,
    color: COLORS.textGray,
    fontWeight: '500'
  },

  roleTextSelected: {
    color: COLORS.primary,
    fontWeight: '600'
  },

  buttonWrapper: {
    width: '100%',
    marginTop: 42
  },

  continueButton: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },

  continueText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  },

  footer: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 36
  },

  footerText: {
    fontSize: 12,
    color: COLORS.textGray
  },

  copyright: {
    fontSize: 11,
    color: '#AAA',
    marginTop: 10
  }
});
