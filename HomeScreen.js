import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { TripContext } from '../context/TripContext';
import { calculateDaysLeft } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const { trips } = useContext(TripContext);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 18 }}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerSubtitle}>YOUR ADVENTURES</Text>
          <Text style={styles.headerTitle}>Upcoming Itineraries</Text>
        </View>
        <TouchableOpacity 
          style={styles.addBtn}
          onPress={() => navigation.navigate('NewTrip')}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {trips.map(trip => (
        <TouchableOpacity 
          key={trip.id} 
          style={styles.card}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('TripDetails', { tripId: trip.id })}
        >
          <Image source={{ uri: trip.image }} style={styles.cardImage} />
          
          <View style={styles.cardOverlay}>
            <View style={[styles.statusPill, trip.status === 'CONFIRMED' ? styles.statusConfirmed : styles.statusPlanning]}>
              <Text style={[styles.statusText, trip.status === 'CONFIRMED' ? styles.statusTextConfirmed : styles.statusTextPlanning]}>
                {trip.status}
              </Text>
            </View>
            <View style={styles.daysBadge}>
              <Text style={styles.daysText}>{calculateDaysLeft(trip)}</Text>
            </View>
          </View>

          <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>{trip.title}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={14} color="#9A3412" />
              <Text style={styles.cardLocation}>{trip.destination}</Text>
            </View>
            
            <View style={styles.cardFooter}>
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={14} color="#786558" />
                <Text style={styles.cardDate}>{trip.date}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="people-outline" size={14} color="#786558" />
                <Text style={styles.cardMembers}>{trip.travelers || trip.members} Travelers</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FAF6EE' 
  },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20,
    marginTop: 6,
  },
  headerSubtitle: { 
    fontSize: 11, 
    fontWeight: '800', 
    color: '#9A3412', 
    letterSpacing: 1.2, 
    textTransform: 'uppercase' 
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: '800', 
    color: '#2D1810',
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: '#9A3412',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#9A3412',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  card: { 
    backgroundColor: '#FFFDF8', 
    borderRadius: 20, 
    marginBottom: 20, 
    shadowColor: '#2D1810', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.08, 
    shadowRadius: 12, 
    elevation: 3, 
    borderWidth: 1, 
    borderColor: '#EFE2CE',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#F3ECE0',
  },
  cardOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusPill: { 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  statusPlanning: { backgroundColor: '#FEF3C7' },
  statusConfirmed: { backgroundColor: '#DCFCE7' },
  statusText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  statusTextPlanning: { color: '#B45309' },
  statusTextConfirmed: { color: '#15803D' },
  daysBadge: {
    backgroundColor: 'rgba(20, 10, 5, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  daysText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  cardBody: {
    padding: 16,
  },
  cardTitle: { 
    fontSize: 19, 
    fontWeight: '800', 
    color: '#2D1810', 
    marginBottom: 4 
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardLocation: {
    fontSize: 13,
    color: '#9A3412',
    fontWeight: '600',
    marginLeft: 4,
  },
  cardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#F3ECE0' 
  },
  infoRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  cardDate: { 
    fontSize: 12, 
    color: '#786558', 
    marginLeft: 6, 
    fontWeight: '500' 
  },
  cardMembers: { 
    fontSize: 12, 
    color: '#786558', 
    marginLeft: 6, 
    fontWeight: '500' 
  },
});
