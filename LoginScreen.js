import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <View style={styles.container}>
      {/* Beautiful Background Video Section */}
      <View style={styles.videoContainer}>
        <Video
          source={{ uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' }}
          rate={1.0}
          volume={0.0}
          isMuted={true}
          resizeMode="cover"
          shouldPlay
          isLooping
          style={styles.video}
        />
        <View style={styles.videoOverlay}>
          <Text style={styles.heroTitle}>Together We Go</Text>
          <Text style={styles.heroSubtitle}>Group Trip Planner</Text>
        </View>
      </View>

      {/* Login / Sign Up Form */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.formContainer}>
        <Text style={styles.formTitle}>{isSignUp ? 'Create an Account' : 'Welcome Back'}</Text>

        <View style={styles.inputGroup}>
          <Ionicons name="mail-outline" size={20} color="#94A3B8" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="Email Address" 
            placeholderTextColor="#94A3B8" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" style={styles.icon} />
          <TextInput 
            style={styles.input} 
            placeholder="Password" 
            placeholderTextColor="#94A3B8" 
            secureTextEntry 
            value={password} 
            onChangeText={setPassword} 
          />
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={onLogin} activeOpacity={0.8}>
          <Text style={styles.primaryBtnText}>{isSignUp ? 'Sign Up' : 'Log In'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.toggleBtn} onPress={() => setIsSignUp(!isSignUp)}>
          <Text style={styles.toggleBtnText}>
            {isSignUp ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  videoContainer: { flex: 0.45, position: 'relative' }, 
  video: { width: '100%', height: '100%' },
  videoOverlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(15, 23, 42, 0.4)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  heroTitle: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: 1 },
  heroSubtitle: { fontSize: 13, color: '#F8FAFC', marginTop: 8, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase' },
  
  formContainer: { 
    flex: 0.55, 
    padding: 32, 
    justifyContent: 'center', 
    backgroundColor: '#FFFFFF', 
    borderTopLeftRadius: 24, 
    borderTopRightRadius: 24, 
    marginTop: -24 
  },
  formTitle: { fontSize: 24, fontWeight: '700', color: '#0F172A', marginBottom: 24, textAlign: 'center' },
  
  inputGroup: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F8FAFC', 
    borderWidth: 1, 
    borderColor: '#E2E8F0', 
    borderRadius: 12, 
    marginBottom: 16, 
    paddingHorizontal: 16 
  },
  icon: { marginRight: 12 },
  input: { flex: 1, paddingVertical: 16, fontSize: 15, color: '#0F172A' },
  
  primaryBtn: { 
    backgroundColor: '#0F172A', 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 8, 
    shadowColor: '#0F172A', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.2, 
    shadowRadius: 8, 
    elevation: 4 
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
  
  toggleBtn: { marginTop: 24, alignItems: 'center' },
  toggleBtnText: { color: '#64748B', fontSize: 13, fontWeight: '600' }
});
