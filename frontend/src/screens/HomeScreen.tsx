import React, { FC } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import HeroSection from '../components/HeroSection';
import OurServices from '../components/OurServices';
import CompliancePackageCard from '../components/CompliancePackageCard';
import GSTCompliancePackageCard from '../components/GSTCompliancePackageCard';
import NeedExpertHelpCard from '../components/NeedExpertHelpCard';

const HomeScreen: FC = () => {
  return (
    <ScrollView style={styles.container}>
      {/* HERO SECTION */}
      <HeroSection />
      <OurServices/>
      <CompliancePackageCard/>
      <GSTCompliancePackageCard/>
      <NeedExpertHelpCard/>

      {/* PAGE CONTENT */}
      <View style={styles.content}>
        <Text style={styles.text}>Home</Text>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  content: {
    padding: 16,
  },

  text: {
    fontSize: 22,
  },
});
