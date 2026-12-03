import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  Platform,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AccountScreen({ navigation }) {
  // Account state
  const [fullName, setFullName] = useState('Harshith Kumar');
  const [username, setUsername] = useState('harshith_travels');
  const [email, setEmail] = useState('harshith@togetherwego.app');
  const [password, setPassword] = useState('Kyoto2026!Secure');
  const [showPassword, setShowPassword] = useState(false);
  const [age, setAge] = useState('21');
  const [gender, setGender] = useState('Male');
  
  // Essential Travel Profile details
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [homeAirport, setHomeAirport] = useState('SFO • San Francisco');
  const [passport, setPassport] = useState('USA • P98214402');
  const [emergencyContact, setEmergencyContact] = useState('Priya K. (+1 555-891-2345)');
  const [dietary, setDietary] = useState('Vegetarian • Nut Allergy');

  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
    if (Platform.OS !== 'web') {
      Alert.alert("Success", "Your account information has been updated.");
    }
  };

  const genderOptions = ['Male', 'Female', 'Non-Binary', 'Other'];

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Account</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile Avatar & Hero Card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>HK</Text>
            </View>
            <TouchableOpacity style={styles.cameraBadge} activeOpacity={0.8} onPress={() => alert('Photo upload coming soon')}>
              <Ionicons name="camera" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.avatarName}>{fullName}</Text>
          <Text style={styles.avatarUsername}>@{username}</Text>
          <View style={styles.verifiedBadge}>
            <Ionicons name="shield-checkmark" size={13} color="#15803D" style={{ marginRight: 4 }} />
            <Text style={styles.verifiedText}>Verified Traveler • FBLA Explorer</Text>
          </View>
        </View>

        {savedNotice && (
          <View style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={18} color="#15803D" style={{ marginRight: 6 }} />
            <Text style={styles.successBannerText}>Account profile saved successfully!</Text>
          </View>
        )}

        {/* SECTION 1: PERSONAL & LOGIN INFO */}
        <Text style={styles.sectionHeading}>LOGIN & CREDENTIALS</Text>
        <View style={styles.formCard}>
          
          {/* Full Name */}
          <Text style={styles.inputLabel}>FULL NAME</Text>
          <View style={styles.inputRow}>
            <Ionicons name="person-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Full Name"
              placeholderTextColor="#A8998C"
            />
          </View>

          {/* Username */}
          <Text style={styles.inputLabel}>USERNAME</Text>
          <View style={styles.inputRow}>
            <Ionicons name="at-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={username}
              onChangeText={setUsername}
              placeholder="username"
              placeholderTextColor="#A8998C"
              autoCapitalize="none"
            />
          </View>

          {/* Email */}
          <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
          <View style={styles.inputRow}>
            <Ionicons name="mail-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor="#A8998C"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password with Eye Toggle */}
          <Text style={styles.inputLabel}>PASSWORD</Text>
          <View style={styles.inputRow}>
            <Ionicons name="lock-closed-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={[styles.textInput, { flex: 1 }]}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholder="Password"
              placeholderTextColor="#A8998C"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
              <Ionicons 
                name={showPassword ? "eye-off-outline" : "eye-outline"} 
                size={20} 
                color="#786558" 
              />
            </TouchableOpacity>
          </View>

          {/* Age & Gender Row */}
          <View style={styles.twoColRow}>
            <View style={{ flex: 0.35, marginRight: 10 }}>
              <Text style={styles.inputLabel}>AGE</Text>
              <View style={styles.inputRow}>
                <Ionicons name="calendar-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
                <TextInput 
                  style={styles.textInput}
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                  placeholder="Age"
                  placeholderTextColor="#A8998C"
                />
              </View>
            </View>

            <View style={{ flex: 0.65 }}>
              <Text style={styles.inputLabel}>GENDER</Text>
              <View style={styles.genderPillsRow}>
                {genderOptions.map(opt => (
                  <TouchableOpacity 
                    key={opt}
                    style={[styles.genderPill, gender === opt && styles.genderPillActive]}
                    onPress={() => setGender(opt)}
                  >
                    <Text style={[styles.genderPillText, gender === opt && styles.genderPillTextActive]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

        </View>

        {/* SECTION 2: ESSENTIAL TRAVEL DETAILS */}
        <Text style={[styles.sectionHeading, { marginTop: 22 }]}>ESSENTIAL TRAVEL INFO</Text>
        <View style={styles.formCard}>
          
          {/* Phone */}
          <Text style={styles.inputLabel}>PHONE NUMBER</Text>
          <View style={styles.inputRow}>
            <Ionicons name="call-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="+1 (555) 000-0000"
              placeholderTextColor="#A8998C"
            />
          </View>

          {/* Passport */}
          <Text style={styles.inputLabel}>PASSPORT DETAILS</Text>
          <View style={styles.inputRow}>
            <Ionicons name="document-text-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={passport}
              onChangeText={setPassport}
              placeholder="Country & Passport #"
              placeholderTextColor="#A8998C"
            />
          </View>

          {/* Home Airport */}
          <Text style={styles.inputLabel}>HOME / DEPARTURE AIRPORT</Text>
          <View style={styles.inputRow}>
            <Ionicons name="airplane-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={homeAirport}
              onChangeText={setHomeAirport}
              placeholder="e.g. SFO or JFK"
              placeholderTextColor="#A8998C"
            />
          </View>

          {/* Emergency Contact */}
          <Text style={styles.inputLabel}>EMERGENCY CONTACT</Text>
          <View style={styles.inputRow}>
            <Ionicons name="medkit-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={emergencyContact}
              onChangeText={setEmergencyContact}
              placeholder="Name & Contact #"
              placeholderTextColor="#A8998C"
            />
          </View>

          {/* Dietary Restrictions */}
          <Text style={styles.inputLabel}>DIETARY PREFERENCES / ALLERGIES</Text>
          <View style={styles.inputRow}>
            <Ionicons name="restaurant-outline" size={18} color="#9A3412" style={styles.fieldIcon} />
            <TextInput 
              style={styles.textInput}
              value={dietary}
              onChangeText={setDietary}
              placeholder="e.g. Halal, Vegan, Nut allergy"
              placeholderTextColor="#A8998C"
            />
          </View>

        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} activeOpacity={0.88} onPress={handleSave}>
          <Ionicons name="checkmark-done" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.saveBtnText}>Save Account Changes</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6EE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2D1810',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 44 : 20,
    paddingBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  scrollContent: {
    padding: 18,
  },
  avatarCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#9A3412',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FDE68A',
  },
  avatarInitials: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2D1810',
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFDF8',
  },
  avatarName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2D1810',
  },
  avatarUsername: {
    fontSize: 13,
    color: '#9A3412',
    fontWeight: '600',
    marginTop: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 10,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#BBF7D0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  successBannerText: {
    color: '#15803D',
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9A3412',
    letterSpacing: 1.2,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  formCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 18,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#786558',
    letterSpacing: 0.8,
    marginBottom: 6,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  fieldIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#2D1810',
    fontWeight: '600',
  },
  twoColRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  genderPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 2,
  },
  genderPill: {
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  genderPillActive: {
    backgroundColor: '#9A3412',
    borderColor: '#9A3412',
  },
  genderPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#786558',
  },
  genderPillTextActive: {
    color: '#FFFFFF',
  },
  saveBtn: {
    backgroundColor: '#9A3412',
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#9A3412',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
