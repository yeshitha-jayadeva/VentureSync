import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  StyleSheet, 
  Platform, 
  Pressable,
  Switch,
  ScrollView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export default function HamburgerMenu({ onLogout }) {
  const navigation = useNavigation();
  const [menuVisible, setMenuVisible] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'payments', 'documents', 'settings', 'help'

  // Settings toggles
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [unitKm, setUnitKm] = useState(false);

  const menuItems = [
    { icon: 'person-outline', label: 'My Account', action: 'account' },
    { icon: 'wallet-outline', label: 'Payment Methods', action: 'payments' }, 
    { icon: 'document-text-outline', label: 'Travel Documents', action: 'documents' }, 
    { icon: 'settings-outline', label: 'Settings', action: 'settings' },
    { icon: 'help-buoy-outline', label: 'Help & Support', action: 'help' },
  ];

  const handleItemPress = (action) => {
    setMenuVisible(false);
    if (action === 'account') {
      navigation.navigate('Account');
    } else {
      setActiveModal(action);
    }
  };

  return (
    <View>
      {/* 3-line Pancake Stack Icon */}
      <TouchableOpacity 
        onPress={() => setMenuVisible(true)} 
        style={styles.iconContainer}
        activeOpacity={0.7}
      >
        <Ionicons name="menu" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      {/* 1. MAIN APP MENU (BOTTOM SHEET) */}
      <Modal visible={menuVisible} transparent={true} animationType="slide">
        <View style={styles.overlayWrapper}>
          <Pressable style={styles.overlayBackground} onPress={() => setMenuVisible(false)} />
          
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            
            <View style={styles.menuHeader}>
              <View>
                <Text style={styles.menuSubtitle}>QUICK ACCESS</Text>
                <Text style={styles.menuTitle}>App Menu</Text>
              </View>
              <TouchableOpacity onPress={() => setMenuVisible(false)} style={styles.closeBtn}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.itemsContainer}>
              {menuItems.map((item, index) => (
                <TouchableOpacity 
                  key={index} 
                  style={styles.menuItem} 
                  activeOpacity={0.7}
                  onPress={() => handleItemPress(item.action)}
                >
                  <View style={styles.iconBox}>
                    <Ionicons name={item.icon} size={20} color="#9A3412" />
                  </View>
                  <Text style={styles.menuText}>{item.label}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#CBD5E1" />
                </TouchableOpacity>
              ))}

              <View style={styles.divider} />
              
              {/* Log Out Option */}
              <TouchableOpacity 
                style={styles.menuItem} 
                activeOpacity={0.7}
                onPress={() => {
                  setMenuVisible(false);
                  if (onLogout) onLogout();
                }}
              >
                <View style={[styles.iconBox, { backgroundColor: '#FEF2F2' }]}>
                  <Ionicons name="log-out-outline" size={20} color="#DC2626" />
                </View>
                <Text style={[styles.menuText, { color: '#DC2626' }]}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 2. PAYMENT METHODS MODAL */}
      <Modal visible={activeModal === 'payments'} transparent={true} animationType="slide">
        <View style={styles.overlayWrapper}>
          <Pressable style={styles.overlayBackground} onPress={() => setActiveModal(null)} />
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Payment Methods</Text>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <View style={styles.walletCard}>
                <Text style={styles.walletLabel}>GROUP TRIP POOL BALANCE</Text>
                <Text style={styles.walletAmount}>$340.00</Text>
                <Text style={styles.walletSub}>Auto-split ready for meals & transit</Text>
              </View>

              <Text style={styles.subHeading}>SAVED CARDS</Text>
              <View style={styles.paymentRow}>
                <Ionicons name="card-outline" size={22} color="#9A3412" />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>Chase Sapphire Reserve (•••• 4092)</Text>
                  <Text style={styles.cardSub}>Default for group bookings • Exp 08/29</Text>
                </View>
                <Ionicons name="checkmark-circle" size={20} color="#15803D" />
              </View>

              <View style={styles.paymentRow}>
                <Ionicons name="logo-apple" size={22} color="#2D1810" />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>Apple Pay</Text>
                  <Text style={styles.cardSub}>Instant tap & settlement enabled</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.actionBtn} onPress={() => alert('New payment method dialog')}>
                <Text style={styles.actionBtnText}>+ Add New Payment Method</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 3. TRAVEL DOCUMENTS MODAL */}
      <Modal visible={activeModal === 'documents'} transparent={true} animationType="slide">
        <View style={styles.overlayWrapper}>
          <Pressable style={styles.overlayBackground} onPress={() => setActiveModal(null)} />
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Travel Documents</Text>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <View style={styles.docRow}>
                <View style={styles.docIconWrap}>
                  <Ionicons name="airplane-outline" size={20} color="#9A3412" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>Flight JL 408 Boarding Pass</Text>
                  <Text style={styles.cardSub}>Seat 12A • Gate A4 • QR Ready</Text>
                </View>
                <Ionicons name="download-outline" size={20} color="#786558" />
              </View>

              <View style={styles.docRow}>
                <View style={styles.docIconWrap}>
                  <Ionicons name="train-outline" size={20} color="#9A3412" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>Japan Rail 7-Day Pass Voucher</Text>
                  <Text style={styles.cardSub}>Exchange Order #JR-99120</Text>
                </View>
                <Ionicons name="download-outline" size={20} color="#786558" />
              </View>

              <View style={styles.docRow}>
                <View style={styles.docIconWrap}>
                  <Ionicons name="shield-outline" size={20} color="#9A3412" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>Allianz International Travel Insurance</Text>
                  <Text style={styles.cardSub}>Policy #US-8841-A • Active</Text>
                </View>
                <Ionicons name="download-outline" size={20} color="#786558" />
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* 4. SETTINGS MODAL */}
      <Modal visible={activeModal === 'settings'} transparent={true} animationType="slide">
        <View style={styles.overlayWrapper}>
          <Pressable style={styles.overlayBackground} onPress={() => setActiveModal(null)} />
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>App Settings</Text>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <View style={styles.settingToggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Push Notifications</Text>
                  <Text style={styles.cardSub}>Flight gate changes & itinerary updates</Text>
                </View>
                <Switch 
                  value={notificationsEnabled} 
                  onValueChange={setNotificationsEnabled} 
                  trackColor={{ false: '#E2E8F0', true: '#9A3412' }}
                />
              </View>

              <View style={styles.settingToggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Metric Distance (km)</Text>
                  <Text style={styles.cardSub}>Use kilometers instead of miles</Text>
                </View>
                <Switch 
                  value={unitKm} 
                  onValueChange={setUnitKm} 
                  trackColor={{ false: '#E2E8F0', true: '#9A3412' }}
                />
              </View>

              <View style={styles.settingToggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>Offline Data Sync</Text>
                  <Text style={styles.cardSub}>Save itineraries for no-cellular zones</Text>
                </View>
                <Ionicons name="cloud-done-outline" size={22} color="#15803D" />
              </View>

              <View style={styles.appVersionBox}>
                <Text style={styles.appVersionText}>Together We Go • Version 2.5.0 (FBLA Edition)</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* 5. HELP & SUPPORT MODAL */}
      <Modal visible={activeModal === 'help'} transparent={true} animationType="slide">
        <View style={styles.overlayWrapper}>
          <Pressable style={styles.overlayBackground} onPress={() => setActiveModal(null)} />
          <View style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Help & Support</Text>
              <TouchableOpacity onPress={() => setActiveModal(null)}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <TouchableOpacity style={styles.helpCard} onPress={() => alert('Connecting to 24/7 Concierge...')}>
                <Ionicons name="headset-outline" size={24} color="#9A3412" />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>24/7 Traveler Concierge</Text>
                  <Text style={styles.cardSub}>Immediate support for flights and emergencies</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.helpCard} onPress={() => alert('Opening FBLA Project Documentation')}>
                <Ionicons name="book-outline" size={24} color="#9A3412" />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cardTitle}>User Guide & Features</Text>
                  <Text style={styles.cardSub}>How group planning, voting & expenses work</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: { paddingHorizontal: 16 },
  overlayWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlayBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(25, 12, 6, 0.6)',
  },
  bottomSheet: {
    backgroundColor: '#FFFDF8',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    paddingTop: 12,
    paddingHorizontal: 22,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 20,
    borderWidth: 1,
    borderColor: '#EFE2CE',
  },
  dragHandle: {
    width: 44,
    height: 5,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 14,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  menuSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9A3412',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2D1810',
  },
  closeBtn: {
    padding: 4,
  },
  itemsContainer: {
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D1810',
    marginLeft: 16,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3ECE0',
    marginVertical: 10,
  },
  modalContent: {
    paddingTop: 4,
  },
  subHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: '#786558',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 14,
    textTransform: 'uppercase',
  },
  walletCard: {
    backgroundColor: '#6E240D',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  walletLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FBBF24',
    letterSpacing: 0.8,
  },
  walletAmount: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 4,
  },
  walletSub: {
    fontSize: 12,
    color: '#FED7AA',
    marginTop: 2,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D1810',
  },
  cardSub: {
    fontSize: 12,
    color: '#786558',
    marginTop: 2,
  },
  actionBtn: {
    backgroundColor: '#9A3412',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  docIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3ECE0',
  },
  appVersionBox: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 10,
  },
  appVersionText: {
    fontSize: 12,
    color: '#A8998C',
    fontWeight: '600',
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
});
