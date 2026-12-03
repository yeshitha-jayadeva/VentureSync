import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TripContext } from '../context/TripContext';
import { Ionicons } from '@expo/vector-icons';

export default function NewTripScreen({ navigation }) {
  const { addTrip } = useContext(TripContext);
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [startDate, setStartDate] = useState('');
  const [budget, setBudget] = useState('2500');
  const [members, setMembers] = useState('2');

  const handleCreate = () => {
    if (!title.trim()) return alert("Trip name or destination is required.");
    
    // Default to future date in 2027 if none entered
    const finalDate = date.trim() || 'Jan 15 - Jan 22, 2027';
    const finalStartDate = startDate.trim() || '2027-01-15';

    addTrip({ 
      title: title.trim(), 
      destination: destination.trim() || title.trim(),
      date: finalDate, 
      startDate: finalStartDate,
      budget: budget.trim(),
      members: parseInt(members) || 2 
    });

    setTitle(''); 
    setDestination(''); 
    setDate(''); 
    setStartDate('');
    setBudget('2500');
    setMembers('2');
    
    navigation.navigate('Home');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formCard}>
          <Text style={styles.formSubtitle}>PLAN A NEW ADVENTURE</Text>
          <Text style={styles.sectionTitle}>Trip Details</Text>
          
          <View style={styles.todayNotice}>
            <Ionicons name="time-outline" size={16} color="#9A3412" style={{ marginRight: 6 }} />
            <Text style={styles.todayNoticeText}>Reference Date: Nov 23, 2026</Text>
          </View>
          
          <Text style={styles.label}>TRIP TITLE</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g., Swiss Alps Winter Retreat" 
            placeholderTextColor="#A8998C" 
            value={title} 
            onChangeText={setTitle} 
          />

          <Text style={styles.label}>DESTINATION (CITY, COUNTRY)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g., Zermatt, Switzerland" 
            placeholderTextColor="#A8998C" 
            value={destination} 
            onChangeText={setDestination} 
          />
          
          <Text style={styles.label}>DISPLAY DATES (FUTURE)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g., Dec 15 - Dec 22, 2026" 
            placeholderTextColor="#A8998C" 
            value={date} 
            onChangeText={setDate} 
          />

          <Text style={styles.label}>START DATE FOR COUNTDOWN (YYYY-MM-DD)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="e.g., 2026-12-15" 
            placeholderTextColor="#A8998C" 
            value={startDate} 
            onChangeText={setStartDate} 
          />
          
          <View style={styles.twoColumnRow}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>BUDGET ($)</Text>
              <TextInput 
                style={styles.input} 
                placeholder="2500" 
                placeholderTextColor="#A8998C" 
                keyboardType="numeric" 
                value={budget} 
                onChangeText={setBudget} 
              />
            </View>

            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.label}>TRAVELERS</Text>
              <TextInput 
                style={styles.input} 
                placeholder="2" 
                placeholderTextColor="#A8998C" 
                keyboardType="numeric" 
                value={members} 
                onChangeText={setMembers} 
              />
            </View>
          </View>

          <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={handleCreate}>
            <Text style={styles.buttonText}>Initialize Trip</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FAF6EE' 
  },
  scrollContent: {
    padding: 20,
    justifyContent: 'center',
  },
  formCard: { 
    backgroundColor: '#FFFDF8', 
    padding: 24, 
    borderRadius: 20, 
    shadowColor: '#2D1810', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 12, 
    elevation: 3, 
    borderWidth: 1, 
    borderColor: '#EFE2CE' 
  },
  formSubtitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9A3412',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  sectionTitle: { 
    fontSize: 22, 
    fontWeight: '800', 
    color: '#2D1810', 
    marginBottom: 16 
  },
  todayNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  todayNoticeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#9A3412',
  },
  label: { 
    fontSize: 11, 
    fontWeight: '800', 
    color: '#786558', 
    letterSpacing: 0.8, 
    marginBottom: 6 
  },
  input: { 
    backgroundColor: '#FAF6EE', 
    padding: 13, 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#EFE2CE', 
    marginBottom: 16, 
    fontSize: 14, 
    color: '#2D1810' 
  },
  twoColumnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: { 
    backgroundColor: '#9A3412', 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 8,
    shadowColor: '#9A3412',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: { 
    color: '#FFFFFF', 
    fontSize: 15, 
    fontWeight: '700', 
    letterSpacing: 0.5 
  }
});
