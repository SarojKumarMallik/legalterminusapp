import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';

const COLORS = {
  primary: '#2FA84F',
  primarySoft: '#EAF7EE',
  dark: '#1F2937',
  gray: '#6B7280',
  border: '#E5E7EB',
  background: '#F4FBF6',
  card: '#FFFFFF',
  danger: '#E53935'
};

const ProfileScreen = () => {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* PROFILE HEADER */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>

        <Text style={styles.name}>Saroj Kumar Mallik</Text>
        <Text style={styles.email}>sarojkumarmallik95@gmail.com</Text>
      </View>

      {/* PERSONAL INFO */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Icon name="user" size={18} color={COLORS.primary} />
          <Text style={styles.sectionTitle}> Personal Information</Text>
        </View>

        {/* EXTRA SPACE BELOW HEADING */}
        <View style={styles.sectionSpacer} />

        <InfoRow
          icon="envelope"
          label="Email"
          value="sarojkumarmallik95@gmail.com"
        />

        <Divider />

        <InfoRow
          icon="phone"
          label="Phone"
          value="8117048317"
        />
      </View>

      {/* QUICK ACTIONS */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Icon name="bolt" size={18} color={COLORS.primary} />
          <Text style={styles.sectionTitle}> Quick Actions</Text>
        </View>

        <View style={styles.sectionSpacer} />

        <ActionRow
          icon="building"
          title="Name Check"
          subtitle="Check company name availability"
        />

        <ActionRow
          icon="headset"
          title="Support Tickets"
          subtitle="View and manage support tickets"
        />

        <ActionRow
          icon="comments"
          title="Chat Support"
          subtitle="Instant help from our team"
        />

        <ActionRow
          icon="shield-alt"
          title="DSC Registration"
          subtitle="Digital Signature Certificates"
        />
      </View>

      {/* ACCOUNT MANAGEMENT */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Icon name="user-cog" size={18} color={COLORS.primary} />
          <Text style={styles.sectionTitle}> Account Management</Text>
        </View>

        <View style={styles.sectionSpacer} />

        <TouchableOpacity style={styles.deleteRow}>
          <View style={[styles.iconBox, { backgroundColor: '#FDECEC' }]}>
            <Icon name="trash" size={16} color={COLORS.danger} />
          </View>

          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={styles.deleteTitle}>Delete Account</Text>
            <Text style={styles.deleteSub}>
              Permanently delete your account
            </Text>
          </View>

          <Icon name="chevron-right" size={14} color={COLORS.gray} />
        </TouchableOpacity>
      </View>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>
          <Icon name="sign-out-alt" size={16} /> Logout
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
};

export default ProfileScreen;

/* ================= COMPONENTS ================= */

const InfoRow = ({ icon, label, value }: any) => (
  <View style={styles.infoRow}>
    <View style={styles.iconBox}>
      <Icon name={icon} size={16} color={COLORS.primary} />
    </View>

    <View style={{ marginLeft: 14 }}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

const ActionRow = ({ icon, title, subtitle }: any) => (
  <>
    <TouchableOpacity style={styles.actionRow}>
      <View style={styles.iconBox}>
        <Icon name={icon} size={18} color={COLORS.primary} />
      </View>

      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={styles.actionTitle}>{title}</Text>
        <Text style={styles.actionSub}>{subtitle}</Text>
      </View>

      <Icon name="chevron-right" size={14} color={COLORS.gray} />
    </TouchableOpacity>

    <Divider />
  </>
);

const Divider = () => (
  <View style={styles.divider} />
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16
  },

  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 22,

    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 7
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18
  },

  avatarText: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: '700'
  },

  name: {
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.dark
  },

  email: {
    fontSize: 15,
    color: COLORS.gray,
    marginTop: 8
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 20,
    marginBottom: 22
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:7
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.dark
  },

  /* 👇 EXTRA SPACE BELOW HEADING */
  sectionSpacer: {
    height: 18
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  label: {
    fontSize: 14,
    color: COLORS.gray
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 4
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 18
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark
  },

  actionSub: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 6
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center'
  },

  deleteRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  deleteTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.danger
  },

  deleteSub: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 6
  },

  logoutButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 44
  },

  logoutText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600'
  }
});
