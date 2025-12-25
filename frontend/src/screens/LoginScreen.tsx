import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome5';

const PRIMARY = '#2FA84F';
const TEXT_GRAY = '#8E8E8E';
const BORDER = '#E6E6E6';
const DARK = '#1F1F1F';

const LoginScreen = ({ navigation }: any) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [secure, setSecure] = useState<boolean>(true);
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  // 🔒 LOGIC UNCHANGED
  const handleLogin = () => {
    if (
      (username === 'admin' || username === '8117048317') &&
      password === '123'
    ) {
      navigation.replace('Main');
    } else {
      Alert.alert('Error', 'Invalid Credentials');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* LOGO */}
        <Image
          source={require('../assets/schoolvoice.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TITLE */}
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        {/* USERNAME */}
        <View style={styles.inputContainer}>
          <Icon name="user" size={18} color={TEXT_GRAY} solid />
          <TextInput
            placeholder="Username or Phone"
            placeholderTextColor={TEXT_GRAY}
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputContainer}>
          <Icon name="lock" size={18} color={TEXT_GRAY} solid />
          <TextInput
            placeholder="Password"
            placeholderTextColor={TEXT_GRAY}
            secureTextEntry={secure}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Icon
              name={secure ? 'eye-slash' : 'eye'}
              size={18}
              color={TEXT_GRAY}
            />
          </TouchableOpacity>
        </View>

        {/* REMEMBER ME + FORGOT */}
        <View style={styles.optionsRow}>
          <TouchableOpacity
            style={styles.rememberRow}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.checkbox,
                rememberMe && styles.checkboxChecked
              ]}
            >
              {rememberMe && (
                <Icon name="check" size={12} color="#FFF" />
              )}
            </View>
            <Text style={styles.rememberText}>Remember me</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* LOGIN BUTTON */}
        <TouchableOpacity
          onPress={handleLogin}
          activeOpacity={0.85}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        {/* CREATE ACCOUNT */}
        <View style={styles.createRow}>
          <Text style={styles.createText}>
            Don’t have an account?
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('CreateUser')}
          >
            <Text style={styles.createLink}> Create</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFF'
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 26
  },

  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 20
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: DARK,
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: TEXT_GRAY,
    textAlign: 'center',
    marginBottom: 34,
    marginTop: 6
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 18,
    backgroundColor: '#FFF',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4
  },

  input: {
    flex: 1,
    fontSize: 15,
    marginHorizontal: 12,
    color: DARK
  },

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18
  },

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },

  checkboxChecked: {
    backgroundColor: PRIMARY,
    borderColor: PRIMARY
  },

  rememberText: {
    fontSize: 13,
    color: DARK
  },

  forgot: {
    fontSize: 13,
    color: PRIMARY
  },

  button: {
    height: 56,
    borderRadius: 18,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,

    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 7
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  },

  createRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 26
  },

  createText: {
    fontSize: 14,
    color: TEXT_GRAY
  },

  createLink: {
    fontSize: 14,
    color: PRIMARY,
    fontWeight: '600'
  }
});
