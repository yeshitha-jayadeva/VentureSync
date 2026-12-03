import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  ImageBackground, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  Modal 
} from 'react-native';
import { TripContext } from '../context/TripContext';
import { calculateDaysLeft } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';

export default function TripDetailScreen({ route, navigation }) {
  const { tripId } = route.params;
  const { trips } = useContext(TripContext);
  const trip = trips.find(t => t.id === tripId) || trips[0];

  // Primary view tabs: 'Overview', 'Trip Details' (renamed as requested), 'Team & Chat'
  const [activeView, setActiveView] = useState('Overview');
  
  // Interactive Packing List state
  const [packingItems, setPackingItems] = useState(trip.packingList || []);

  const togglePackingItem = (id) => {
    setPackingItems(prev => prev.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  // Team & Chat state
  const [teamSubTab, setTeamSubTab] = useState('roster'); // 'roster' | 'groupChat'
  const [selectedMemberModal, setSelectedMemberModal] = useState(null);
  const [activeDirectMember, setActiveDirectMember] = useState(null);

  // Group chat state
  const [chatMessage, setChatMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(trip.messages || [
    { id: 1, user: 'Kenji', text: 'Just picked up our JR passes at Terminal 2!' },
    { id: 2, user: 'You', text: 'Boarding JL 408 now, see you in Kyoto!' }
  ]);

  // Direct 1-on-1 Messages state
  const [directInput, setDirectInput] = useState('');
  const [isDirectTyping, setIsDirectTyping] = useState(false);
  const [directConversations, setDirectConversations] = useState({
    m1: [
      { id: 1, user: 'Kenji Sato', text: 'Hey Harshith! I just picked up our JR passes and pocket Wi-Fi at Terminal 2. Let me know when you land!' }
    ],
    m2: [
      { id: 1, user: 'Aoi Takahashi', text: 'Konnichiwa Harshith! Gion Hatanaka Ryokan is confirmed. They will hold our luggage starting at 10:00 AM.' }
    ],
    m3: [
      { id: 1, user: 'Maya Patel', text: 'Hey Harshith! Table at Kichi Kichi Omurice is locked in for 7:30 PM. Hyped for the omelette show!' }
    ],
    aspen1: [
      { id: 1, user: 'Sarah Lin', text: 'Hey Harshith! All ski gear rentals are secured for everyone.' }
    ],
    aspen2: [
      { id: 1, user: 'David Miller', text: 'Hey Harshith! I booked our private snow shuttle from Denver. See you soon!' }
    ],
    hi1: [
      { id: 1, user: 'Alice Chen', text: 'Hey Harshith! The catamaran charter is booked for Day 1 morning.' }
    ],
    hi2: [
      { id: 1, user: 'Bob Martinez', text: 'Hey Harshith! Jeep Wrangler reservation is locked in. Ready for Road to Hana!' }
    ]
  });

  const getDirectMemberReply = (member, userText) => {
    const text = userText.toLowerCase();

    // 1. Kenji Sato (Logistics Lead)
    if (member.name.includes('Kenji')) {
      if (text.includes('train') || text.includes('pass') || text.includes('jr') || text.includes('haruka') || text.includes('ticket')) {
        return 'I have both of our 7-Day JR Pass exchange vouchers in hand! Our reserved Haruka Express train to Kyoto Station leaves at 11:15 AM from Platform 1.';
      }
      if (text.includes('wifi') || text.includes('wi-fi') || text.includes('internet') || text.includes('data') || text.includes('phone') || text.includes('hotspot')) {
        return 'Picked up the unlimited Ninja Pocket Wi-Fi router. The network name & password are on the back sticker, speeds are super fast!';
      }
      if (text.includes('meet') || text.includes('where') || text.includes('terminal') || text.includes('land') || text.includes('flight') || text.includes('gate')) {
        return 'I am waiting right outside International Arrivals Terminal 2 near the Starbucks. Take your time coming through customs!';
      }
      return `Got it Harshith! All transit and logistics under my name are 100% on schedule. Let me know if you need anything else!`;
    }

    // 2. Aoi Takahashi (Accommodations & Ryokan Host)
    if (member.name.includes('Aoi')) {
      if (text.includes('room') || text.includes('check in') || text.includes('check-in') || text.includes('hotel') || text.includes('ryokan') || text.includes('stay') || text.includes('bed')) {
        return 'Our Tatami Suite at Gion Hatanaka is confirmed (Code GH-8921-A). Official check-in is 3:00 PM, but the staff will take our bags as early as 10:00 AM!';
      }
      if (text.includes('onsen') || text.includes('bath') || text.includes('hot spring') || text.includes('spa')) {
        return 'Yes! The ryokan has beautiful cedarwood onsen hot spring baths. They provide traditional Yukata robes in our room.';
      }
      if (text.includes('dinner') || text.includes('kaiseki') || text.includes('food') || text.includes('eat')) {
        return 'For Day 2, our private 9-course Kaiseki dinner will be served directly in our room at 7:00 PM. It features seasonal Kyoto vegetables and wagyu!';
      }
      return `Understood! I will coordinate directly with the ryokan concierge in Gion. Everything for our stay is taken care of!`;
    }

    // 3. Maya Patel (Dining & Excursions Lead)
    if (member.name.includes('Maya')) {
      if (text.includes('omurice') || text.includes('kichi') || text.includes('dinner') || text.includes('eat') || text.includes('food') || text.includes('lunch') || text.includes('restaurant')) {
        return 'Chef Motokichi confirmed our reservation for 7:30 PM! The counter seating is right in front of the cooking show. Don’t be late!';
      }
      if (text.includes('hike') || text.includes('fushimi') || text.includes('torii') || text.includes('shrine') || text.includes('morning') || text.includes('walk')) {
        return 'We are meeting at 6:30 AM for the Fushimi Inari Torii gate sunrise hike. It gets crowded by 8:30 AM, so early morning is magical for photos!';
      }
      if (text.includes('tea') || text.includes('matcha') || text.includes('ceremony') || text.includes('uji')) {
        return 'The private matcha tea workshop in Uji is scheduled for Day 2 at 2:00 PM. We will get to grind our own green tea leaves!';
      }
      return `Sounds great Harshith! I’ve got all our culinary reservations and excursion passes pinned in our itinerary.`;
    }

    // Fallback for other members (Sarah, David, Alice, Bob)
    return `Hey Harshith! All tasks assigned under my name are locked in. Looking forward to an amazing trip!`;
  };

  const handleSendDirectMessage = () => {
    if (!activeDirectMember) return;
    const trimmed = directInput.trim();
    if (!trimmed) return;

    const memberId = activeDirectMember.id;
    const userMsg = { id: Date.now(), user: 'You', text: trimmed };

    setDirectConversations(prev => ({
      ...prev,
      [memberId]: [...(prev[memberId] || []), userMsg]
    }));
    setDirectInput('');
    setIsDirectTyping(true);

    setTimeout(() => {
      const replyText = getDirectMemberReply(activeDirectMember, trimmed);
      const replyMsg = { id: Date.now() + 1, user: activeDirectMember.name, text: replyText };
      setDirectConversations(prev => ({
        ...prev,
        [memberId]: [...(prev[memberId] || []), replyMsg]
      }));
      setIsDirectTyping(false);
    }, 950);
  };

  const getAutomatedReply = (userText) => {
    const text = userText.toLowerCase();

    // 1. Food / Dinner / Lunch / Restaurant / Coffee
    if (text.includes('food') || text.includes('eat') || text.includes('dinner') || text.includes('lunch') || text.includes('restaurant') || text.includes('breakfast') || text.includes('hungry') || text.includes('cafe') || text.includes('reservation')) {
      if (trip.title.includes('Kyoto')) {
        return {
          user: 'Kenji',
          text: 'I booked our table at Kichi Kichi Omurice for 7:30 PM! And let’s definitely hit Nishiki Market for fresh mochi and matcha tomorrow around noon.'
        };
      } else if (trip.title.includes('Aspen')) {
        return {
          user: 'Sarah',
          text: 'Cloud Nine Alpine Bistro is reserved for fondue! And we can grab hot chocolate at Victoria’s right after our morning run.'
        };
      } else {
        return {
          user: 'Alice',
          text: 'Mama’s Fish House is confirmed for sunset dinner! Make sure we arrive 15 minutes early for ocean-side seating.'
        };
      }
    }

    // 2. Flight / Airport / Boarding / Luggage / Gates / Bags
    if (text.includes('flight') || text.includes('airport') || text.includes('land') || text.includes('gate') || text.includes('plane') || text.includes('bag') || text.includes('terminal') || text.includes('pack')) {
      if (trip.title.includes('Kyoto')) {
        return {
          user: 'Kenji',
          text: 'Flight JL 408 is on schedule at Gate A4. I already got our pocket Wi-Fi at Terminal 2, I’ll meet you right by the exit lobby!'
        };
      } else {
        return {
          user: 'David',
          text: 'Flight status is on time! Make sure all liquids and portable battery packs are in your carry-on.'
        };
      }
    }

    // 3. Hotel / Check in / Lodging / Room / Keys
    if (text.includes('hotel') || text.includes('check in') || text.includes('check-in') || text.includes('room') || text.includes('ryokan') || text.includes('chalet') || text.includes('lodge') || text.includes('stay')) {
      const lodging = trip.lodging || {};
      return {
        user: 'Kenji',
        text: `${lodging.name || 'Our stay'} check-in is at ${lodging.checkIn || '3:00 PM'} (Confirmation: ${lodging.reservationId || 'GH-8921-A'}). Front desk confirmed they will store our luggage early!`
      };
    }

    // 4. Weather / Rain / Snow / Temperature / Cold / Clothes
    if (text.includes('weather') || text.includes('rain') || text.includes('temp') || text.includes('cold') || text.includes('hot') || text.includes('snow') || text.includes('coat') || text.includes('jacket') || text.includes('forecast')) {
      if (trip.title.includes('Kyoto')) {
        return {
          user: 'Kenji',
          text: 'Weekly forecast looks great—highs around 21°C and sunny, but dropping to 10°C in the evenings. Pack a light jacket for the temple walks!'
        };
      } else if (trip.title.includes('Aspen')) {
        return {
          user: 'Sarah',
          text: 'Fresh powder forecast with temps between -2°C and 4°C! Pack your thermal layers and tinted ski goggles.'
        };
      } else {
        return {
          user: 'Bob',
          text: 'Sunny 29°C with tropical trade winds all week! Reef-safe sunscreen is packed.'
        };
      }
    }

    // 5. Money / Budget / Pay / Split / Cost / Cash / Yen
    if (text.includes('money') || text.includes('budget') || text.includes('pay') || text.includes('cost') || text.includes('split') || text.includes('yen') || text.includes('cash') || text.includes('dollar')) {
      return {
        user: 'Kenji',
        text: 'I logged this into our group budget tracker! We have $340 in our group pool right now and will auto-split receipts at the end of the day.'
      };
    }

    // 6. Activities / Excursions / Passes / Tour
    if (text.includes('activity') || text.includes('hike') || text.includes('tour') || text.includes('ticket') || text.includes('pass') || text.includes('temple') || text.includes('ski') || text.includes('snorkel')) {
      return {
        user: 'Kenji',
        text: 'All QR vouchers are loaded in the Travel Documents tab! The sunrise Torii gate hike is set for 6:30 AM tomorrow so we beat the rush.'
      };
    }

    // 7. Greetings
    if (text.includes('hi') || text.includes('hello') || text.includes('hey') || text.includes('sup') || text.includes('yo')) {
      return {
        user: 'Kenji',
        text: 'Hey! So hyped for this trip. Check out the Timeline Journey in Trip Details when you get a second!'
      };
    }

    if (text.includes('thanks') || text.includes('thank you') || text.includes('awesome') || text.includes('cool') || text.includes('great')) {
      return {
        user: 'Kenji',
        text: 'Anytime! Let me know if we need to adjust any times on the activities schedule.'
      };
    }

    // Default intelligent fallback
    return {
      user: 'Kenji',
      text: 'Got it, sounds like a great plan! I just noted that down in our trip schedule.'
    };
  };

  const handleSendMessage = () => {
    const trimmed = chatMessage.trim();
    if (!trimmed) return;

    // 1. Add user message
    const userMsg = { id: Date.now(), user: 'You', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setChatMessage('');
    setIsTyping(true);

    // 2. Automated response after realistic typing delay
    setTimeout(() => {
      const reply = getAutomatedReply(trimmed);
      setMessages(prev => [...prev, { id: Date.now() + 1, user: reply.user, text: reply.text }]);
      setIsTyping(false);
    }, 950);
  };

  if (!trip) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>Trip not found.</Text>
      </View>
    );
  }

  // 1. OVERVIEW VIEW
  const renderOverviewScreen = () => {
    const flight = trip.currentDetails || {};
    const happening = trip.happeningNow || {};

    return (
      <View style={styles.viewContent}>
        {/* 3 Metrics Cards Row */}
        <View style={styles.metricsRow}>
          {/* Card 1: Budget */}
          <View style={styles.metricCard}>
            <Ionicons name="cash-outline" size={22} color="#D97706" style={styles.metricIcon} />
            <Text style={styles.metricValue}>{trip.totalBudget || '$2,450'}</Text>
            <Text style={styles.metricLabel}>Total Budget</Text>
          </View>

          {/* Card 2: Travelers */}
          <View style={styles.metricCard}>
            <Ionicons name="people-outline" size={22} color="#D97706" style={styles.metricIcon} />
            <Text style={styles.metricValue}>{trip.travelers || 2}</Text>
            <Text style={styles.metricLabel}>Travelers</Text>
          </View>

          {/* Card 3: Days Left */}
          <View style={styles.metricCard}>
            <Ionicons name="time-outline" size={22} color="#D97706" style={styles.metricIcon} />
            <Text style={styles.metricValue}>{calculateDaysLeft(trip)}</Text>
            <Text style={styles.metricLabel}>Days Left</Text>
          </View>
        </View>

        {/* Section: CURRENT DETAILS */}
        <Text style={styles.sectionHeader}>CURRENT DETAILS</Text>

        {/* Flight / Transit Card */}
        <View style={styles.flightCard}>
          <View style={styles.flightCardHeader}>
            <View style={styles.flightBadge}>
              <Text style={styles.flightBadgeText}>{flight.type || 'FLIGHT'}</Text>
            </View>
            <View style={styles.flightTimeRow}>
              <Ionicons name="time-outline" size={15} color="#2D1810" />
              <Text style={styles.flightTimeText}>{flight.time || '08:45 AM'}</Text>
            </View>
          </View>

          <Text style={styles.flightTitle}>{flight.title || 'Flight JL 408'}</Text>
          <Text style={styles.flightStatus}>{flight.status || 'Boarding'}</Text>

          <View style={styles.flightDetailsRow}>
            <Ionicons name="ticket-outline" size={18} color="#9A3412" />
            <Text style={styles.flightDetailsText}>
              {flight.seatInfo || 'Terminal 2 • Gate A4 • Seat 12A'}
            </Text>
          </View>

          <View style={styles.upgradeNoticeRow}>
            <Ionicons name="information-circle-outline" size={15} color="#786558" />
            <Text style={styles.upgradeNoticeText}>
              {flight.upgradeNote || 'First class upgrade available'}
            </Text>
          </View>
        </View>

        {/* HAPPENING NOW Banner */}
        <TouchableOpacity 
          style={styles.happeningNowCard} 
          activeOpacity={0.9}
          onPress={() => setActiveView('Trip Details')}
        >
          <View style={styles.happeningLeft}>
            <View style={styles.happeningTagRow}>
              <View style={styles.yellowDot} />
              <Text style={styles.happeningTagText}>{happening.statusText || 'HAPPENING NOW'}</Text>
            </View>
            <Text style={styles.happeningTitle}>{happening.title || 'On route to Kyoto'}</Text>
            <Text style={styles.happeningSubtitle}>{happening.subtitle || 'Arriving in 45 mins'}</Text>
          </View>
          <View style={styles.happeningArrowCircle}>
            <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* QUICK ACTIONS HUB */}
        <Text style={[styles.sectionHeader, { marginTop: 24 }]}>QUICK ACTIONS</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity 
            style={styles.quickActionTile}
            activeOpacity={0.75}
            onPress={() => setActiveView('Trip Details')}
          >
            <View style={styles.quickActionIconWrap}>
              <Ionicons name="map-outline" size={22} color="#9A3412" />
            </View>
            <Text style={styles.quickActionTitle}>Itinerary</Text>
            <Text style={styles.quickActionSub}>Timeline view</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickActionTile}
            activeOpacity={0.75}
            onPress={() => setActiveView('Team & Chat')}
          >
            <View style={styles.quickActionIconWrap}>
              <Ionicons name="chatbubbles-outline" size={22} color="#9A3412" />
            </View>
            <Text style={styles.quickActionTitle}>Group Chat</Text>
            <Text style={styles.quickActionSub}>Talk to team</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickActionTile}
            activeOpacity={0.75}
            onPress={() => alert('Opening Travel Documents & Passes...')}
          >
            <View style={styles.quickActionIconWrap}>
              <Ionicons name="ticket-outline" size={22} color="#9A3412" />
            </View>
            <Text style={styles.quickActionTitle}>Documents</Text>
            <Text style={styles.quickActionSub}>Boarding QR</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickActionTile}
            activeOpacity={0.75}
            onPress={() => setActiveView('Trip Details')}
          >
            <View style={styles.quickActionIconWrap}>
              <Ionicons name="checkmark-done-circle-outline" size={22} color="#9A3412" />
            </View>
            <Text style={styles.quickActionTitle}>Packing</Text>
            <Text style={styles.quickActionSub}>Checklist</Text>
          </TouchableOpacity>
        </View>

        {/* GROUP BUDGET & EXPENSES TRACKER */}
        <Text style={[styles.sectionHeader, { marginTop: 24 }]}>GROUP BUDGET PROGRESS</Text>
        <View style={styles.overviewBudgetCard}>
          <View style={styles.overviewBudgetHeader}>
            <View>
              <Text style={styles.overviewBudgetLabel}>TOTAL SPENT</Text>
              <Text style={styles.overviewBudgetValue}>$1,250 <Text style={styles.overviewBudgetTotal}>/ {trip.totalBudget || '$2,450'}</Text></Text>
            </View>
            <View style={styles.budgetPercentBadge}>
              <Text style={styles.budgetPercentText}>51% USED</Text>
            </View>
          </View>

          {/* Progress Bar Track */}
          <View style={styles.budgetProgressTrack}>
            <View style={[styles.budgetProgressFill, { width: '51%' }]} />
          </View>

          {/* Category Chips */}
          <View style={styles.budgetCategoriesRow}>
            <View style={styles.budgetChip}>
              <Text style={styles.budgetChipLabel}>✈️ Flights: $1,100</Text>
            </View>
            <View style={styles.budgetChip}>
              <Text style={styles.budgetChipLabel}>🏨 Stay: $850</Text>
            </View>
            <View style={styles.budgetChip}>
              <Text style={styles.budgetChipLabel}>⛩️ Passes: $350</Text>
            </View>
            <View style={styles.budgetChip}>
              <Text style={styles.budgetChipLabel}>🍜 Food Pool: $150</Text>
            </View>
          </View>
        </View>

        {/* TRAVEL COMPANIONS & WHO'S COMING */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>TRAVEL COMPANIONS</Text>
          <TouchableOpacity onPress={() => alert('Invite link copied: togetherwego.app/join/kyoto-2026')}>
            <Text style={styles.sectionHeaderLink}>+ Invite Friend</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.companionsCard}>
          <View style={styles.companionItem}>
            <View style={[styles.companionAvatar, { backgroundColor: '#9A3412' }]}>
              <Text style={styles.companionAvatarText}>HK</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={styles.companionNameRow}>
                <Text style={styles.companionName}>Harshith Kumar</Text>
                <View style={styles.organizerBadge}>
                  <Text style={styles.organizerBadgeText}>Organizer 👑</Text>
                </View>
              </View>
              <Text style={styles.companionRole}>Trip Leader • Flight JL 408</Text>
            </View>
          </View>

          <View style={styles.companionDivider} />

          <View style={styles.companionItem}>
            <View style={[styles.companionAvatar, { backgroundColor: '#D97706' }]}>
              <Text style={styles.companionAvatarText}>KS</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={styles.companionNameRow}>
                <Text style={styles.companionName}>Kenji Sato</Text>
                <View style={[styles.organizerBadge, { backgroundColor: '#FEF3C7' }]}>
                  <Text style={[styles.organizerBadgeText, { color: '#B45309' }]}>Co-Planner 🎒</Text>
                </View>
              </View>
              <Text style={styles.companionRole}>Logistics Lead • JR Pass Holder</Text>
            </View>
          </View>
        </View>

        {/* LOCAL PULSE & DESTINATION QUICK FACTS */}
        <Text style={[styles.sectionHeader, { marginTop: 24 }]}>LOCAL PULSE • {trip.destination?.toUpperCase() || 'DESTINATION'}</Text>
        <View style={styles.localPulseGrid}>
          <View style={styles.pulseCard}>
            <Ionicons name="time-outline" size={20} color="#9A3412" style={{ marginBottom: 4 }} />
            <Text style={styles.pulseTitle}>Local Time</Text>
            <Text style={styles.pulseValue}>02:24 AM</Text>
            <Text style={styles.pulseSub}>JST • GMT+9</Text>
          </View>

          <View style={styles.pulseCard}>
            <Ionicons name="cash-outline" size={20} color="#9A3412" style={{ marginBottom: 4 }} />
            <Text style={styles.pulseTitle}>Exchange Rate</Text>
            <Text style={styles.pulseValue}>1 USD ≈ 154 ¥</Text>
            <Text style={styles.pulseSub}>Cash preferred</Text>
          </View>

          <View style={styles.pulseCard}>
            <Ionicons name="flash-outline" size={20} color="#9A3412" style={{ marginBottom: 4 }} />
            <Text style={styles.pulseTitle}>Power Plug</Text>
            <Text style={styles.pulseValue}>Type A / B</Text>
            <Text style={styles.pulseSub}>100V 50/60Hz</Text>
          </View>

          <View style={styles.pulseCard}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color="#9A3412" style={{ marginBottom: 4 }} />
            <Text style={styles.pulseTitle}>Key Phrase</Text>
            <Text style={styles.pulseValue}>Arigatou</Text>
            <Text style={styles.pulseSub}>"Thank you"</Text>
          </View>
        </View>

        {/* DAY 1 AT A GLANCE */}
        <Text style={[styles.sectionHeader, { marginTop: 24 }]}>DAY 1 AT A GLANCE</Text>
        <View style={styles.dayPreviewCard}>
          <View style={styles.dayPreviewStep}>
            <View style={styles.previewStepDot} />
            <Text style={styles.previewStepTime}>08:45 AM</Text>
            <Text style={styles.previewStepText}>Arrival on Flight JL 408 (Terminal 2)</Text>
          </View>
          <View style={styles.dayPreviewStep}>
            <View style={styles.previewStepDot} />
            <Text style={styles.previewStepTime}>03:00 PM</Text>
            <Text style={styles.previewStepText}>Check-in at Gion Hatanaka Ryokan</Text>
          </View>
          <View style={styles.dayPreviewStep}>
            <View style={styles.previewStepDot} />
            <Text style={styles.previewStepTime}>07:30 PM</Text>
            <Text style={styles.previewStepText}>Dinner at Kichi Kichi Omurice</Text>
          </View>
          <TouchableOpacity 
            style={styles.viewFullItineraryBtn}
            onPress={() => setActiveView('Trip Details')}
          >
            <Text style={styles.viewFullItineraryText}>Explore Full Timeline & Forecast ➔</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // 2. TRIP DETAILS VIEW (All 6+ requested subtopics)
  const renderTripDetailsScreen = () => {
    const journey = trip.timelineJourney || [];
    const forecast = trip.weeklyForecast || [];
    const activities = trip.activities || [];
    const dining = trip.diningHighlights || [];
    const lodging = trip.lodging || {};
    const tips = trip.localTips || [];

    return (
      <View style={styles.viewContent}>
        
        {/* SUBTOPIC 1: TIMELINE JOURNEY */}
        <Text style={styles.sectionHeader}>TIMELINE JOURNEY</Text>
        <View style={styles.timelineStepperContainer}>
          <View style={styles.stepperDottedLine} />
          <View style={styles.stepperRow}>
            {journey.map((step, index) => (
              <View key={step.id || index} style={styles.stepperNode}>
                <View style={[
                  styles.stepperCircle,
                  step.active ? styles.stepperCircleActive : styles.stepperCircleInactive
                ]}>
                  <Ionicons 
                    name={
                      step.icon === 'airplane' ? 'airplane' :
                      step.icon === 'flash' ? 'flash' :
                      step.icon === 'business' ? 'business' :
                      step.icon === 'car' ? 'car' :
                      step.icon === 'restaurant' ? 'restaurant' : 'moon'
                    } 
                    size={16} 
                    color={step.active ? '#FFFFFF' : '#B45309'} 
                  />
                </View>
                <Text style={styles.stepperTime}>{step.time}</Text>
                <Text style={styles.stepperSubtext}>{step.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* SUBTOPIC 2: WEEKLY FORECAST */}
        <Text style={[styles.sectionHeader, { marginTop: 26 }]}>WEEKLY FORECAST</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.forecastStrip}
        >
          {forecast.map((fc, index) => (
            <View key={index} style={styles.forecastCard}>
              <Text style={styles.forecastDay}>{fc.day}</Text>
              <View style={styles.forecastIconWrapper}>
                <Ionicons name={fc.icon || 'sunny-outline'} size={24} color="#D97706" />
              </View>
              <Text style={styles.forecastTemp}>{fc.temp}</Text>
              <Text style={styles.forecastCondition}>{fc.condition}</Text>
              <View style={styles.forecastPopBadge}>
                <Ionicons name="water-outline" size={11} color="#0284C7" style={{ marginRight: 2 }} />
                <Text style={styles.forecastPopText}>{fc.pop}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* SUBTOPIC 3: ACTIVITIES LIST */}
        <Text style={[styles.sectionHeader, { marginTop: 26 }]}>ACTIVITIES LIST</Text>
        <View style={styles.cardContainer}>
          {activities.map((act, index) => (
            <View key={act.id || index} style={[styles.activityRow, index < activities.length - 1 && styles.itemDivider]}>
              <View style={styles.activityNumberPill}>
                <Text style={styles.activityNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.activityDetails}>
                <View style={styles.activityTitleRow}>
                  <Text style={styles.activityTitle}>{act.title}</Text>
                </View>
                <View style={styles.activityMetaRow}>
                  <Ionicons name="time-outline" size={13} color="#9A3412" style={{ marginRight: 4 }} />
                  <Text style={styles.activityTime}>{act.time}</Text>
                  <View style={styles.categoryPill}>
                    <Text style={styles.categoryPillText}>{act.category}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.activityStatusTag}>
                <Text style={styles.activityStatusText}>{act.badge || act.status}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* SUBTOPIC 4: DINING HIGHLIGHTS */}
        <Text style={[styles.sectionHeader, { marginTop: 26 }]}>DINING HIGHLIGHTS</Text>
        <View style={styles.cardContainer}>
          {dining.map((item, index) => (
            <View key={item.id || index} style={[styles.diningItemRow, index < dining.length - 1 && styles.itemDivider]}>
              <View style={styles.diningIconBox}>
                <Ionicons name={item.icon || 'restaurant-outline'} size={18} color="#B45309" />
              </View>
              <View style={styles.diningTextContainer}>
                <View style={styles.diningHeaderRow}>
                  <Text style={styles.diningItemTitle}>{item.title}</Text>
                  {item.tag && (
                    <View style={styles.diningTag}>
                      <Text style={styles.diningTagText}>{item.tag}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.diningItemDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* SUBTOPIC 5: PACKING LIST */}
        <Text style={[styles.sectionHeader, { marginTop: 26 }]}>PACKING LIST</Text>
        <View style={styles.cardContainer}>
          {packingItems.map((item, index) => (
            <TouchableOpacity 
              key={item.id || index} 
              style={[styles.packingItemRow, index < packingItems.length - 1 && styles.itemDivider]}
              activeOpacity={0.7}
              onPress={() => togglePackingItem(item.id)}
            >
              <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
                {item.checked && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
              <View style={styles.packingTextWrap}>
                <Text style={[styles.packingItemText, item.checked && styles.packingItemTextChecked]}>
                  {item.item}
                </Text>
                <Text style={styles.packingCategoryText}>{item.category}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* SUBTOPIC 6: LODGING & ACCOMMODATION */}
        {lodging.name && (
          <>
            <Text style={[styles.sectionHeader, { marginTop: 26 }]}>LODGING DETAILS</Text>
            <View style={styles.lodgingCard}>
              <View style={styles.lodgingHeader}>
                <View style={styles.lodgingIconBadge}>
                  <Ionicons name="bed-outline" size={20} color="#9A3412" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.lodgingName}>{lodging.name}</Text>
                  <Text style={styles.lodgingRoom}>{lodging.roomType}</Text>
                </View>
              </View>
              
              <View style={styles.lodgingAddressRow}>
                <Ionicons name="location-outline" size={15} color="#786558" style={{ marginRight: 6 }} />
                <Text style={styles.lodgingAddress}>{lodging.address}</Text>
              </View>

              <View style={styles.lodgingTimesRow}>
                <View style={styles.lodgingTimeBox}>
                  <Text style={styles.lodgingTimeLabel}>CHECK-IN</Text>
                  <Text style={styles.lodgingTimeValue}>{lodging.checkIn}</Text>
                </View>
                <View style={styles.lodgingTimeBox}>
                  <Text style={styles.lodgingTimeLabel}>CHECK-OUT</Text>
                  <Text style={styles.lodgingTimeValue}>{lodging.checkOut}</Text>
                </View>
                <View style={styles.lodgingTimeBox}>
                  <Text style={styles.lodgingTimeLabel}>CONFIRMATION</Text>
                  <Text style={styles.lodgingTimeValue}>{lodging.reservationId}</Text>
                </View>
              </View>
            </View>
          </>
        )}

        {/* SUBTOPIC 7: LOCAL & TRAVEL ESSENTIALS */}
        <Text style={[styles.sectionHeader, { marginTop: 26 }]}>LOCAL & TRAVEL ESSENTIALS</Text>
        <View style={styles.cardContainer}>
          {tips.map((item, index) => (
            <View key={item.id || index} style={[styles.infoItemRow, index < tips.length - 1 && styles.itemDivider]}>
              <View style={styles.infoIconSquare}>
                <Ionicons name={item.icon || 'information-circle-outline'} size={18} color="#B45309" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoItemTitle}>{item.title}</Text>
                <Text style={styles.infoItemDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>

      </View>
    );
  };

  // 3. TEAM & CHAT VIEW
  const renderTeamScreen = () => {
    const members = trip.membersList || [];

    // IF 1-ON-1 DIRECT CHAT IS OPEN
    if (activeDirectMember) {
      const conv = directConversations[activeDirectMember.id] || [];

      return (
        <View style={styles.viewContent}>
          {/* Direct Chat Top Bar */}
          <View style={styles.directChatHeaderBar}>
            <TouchableOpacity 
              style={styles.directBackBtn}
              onPress={() => setActiveDirectMember(null)}
            >
              <Ionicons name="arrow-back" size={20} color="#2D1810" />
            </TouchableOpacity>

            <View style={[styles.directMemberAvatar, { backgroundColor: activeDirectMember.color || '#9A3412' }]}>
              <Text style={styles.directMemberAvatarText}>{activeDirectMember.avatar || 'T'}</Text>
            </View>

            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.directChatName}>{activeDirectMember.name}</Text>
              <Text style={styles.directChatRole}>{activeDirectMember.role}</Text>
            </View>

            <View style={styles.directOnlineBadge}>
              <View style={styles.greenDot} />
              <Text style={styles.directOnlineText}>Online</Text>
            </View>
          </View>

          {/* Direct Messages Container */}
          <View style={[styles.cardContainer, { padding: 14, minHeight: 340 }]}>
            <View style={styles.directChatNotice}>
              <Ionicons name="lock-closed-outline" size={13} color="#9A3412" style={{ marginRight: 4 }} />
              <Text style={styles.directChatNoticeText}>
                Direct 1-on-1 discussion with {activeDirectMember.name}
              </Text>
            </View>

            {conv.map(msg => (
              <View 
                key={msg.id} 
                style={[
                  styles.messageBubble, 
                  msg.user === 'You' ? styles.messageSelf : styles.messageOther
                ]}
              >
                {msg.user !== 'You' && <Text style={styles.messageAuthor}>{msg.user}</Text>}
                <Text style={[styles.messageText, msg.user === 'You' && styles.messageTextSelf]}>
                  {msg.text}
                </Text>
              </View>
            ))}

            {isDirectTyping && (
              <View style={[styles.messageBubble, styles.messageOther, { paddingVertical: 8, paddingHorizontal: 12 }]}>
                <Text style={styles.messageAuthor}>{activeDirectMember.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="chatbubble-ellipses-outline" size={15} color="#9A3412" style={{ marginRight: 6 }} />
                  <Text style={[styles.messageText, { fontStyle: 'italic', color: '#786558', fontSize: 12 }]}>typing reply...</Text>
                </View>
              </View>
            )}

            <View style={styles.chatInputRow}>
              <TextInput
                style={styles.chatInput}
                placeholder={`Message ${activeDirectMember.name.split(' ')[0]}...`}
                placeholderTextColor="#A8998C"
                value={directInput}
                onChangeText={setDirectInput}
                onSubmitEditing={handleSendDirectMessage}
              />
              <TouchableOpacity 
                style={styles.chatSendBtn}
                activeOpacity={0.8}
                onPress={handleSendDirectMessage}
              >
                <Ionicons name="send" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      );
    }

    // MAIN ROSTER & GROUP CHAT TABS
    return (
      <View style={styles.viewContent}>
        {/* Sub-Tabs: Travelers & Duties vs Group Chat */}
        <View style={styles.subSegmentRow}>
          <TouchableOpacity 
            style={[styles.subSegmentBtn, teamSubTab === 'roster' && styles.subSegmentBtnActive]}
            onPress={() => setTeamSubTab('roster')}
          >
            <Ionicons 
              name="people-outline" 
              size={15} 
              color={teamSubTab === 'roster' ? '#9A3412' : '#786558'} 
              style={{ marginRight: 6 }} 
            />
            <Text style={[styles.subSegmentText, teamSubTab === 'roster' && styles.subSegmentTextActive]}>
              Travelers & Duties
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.subSegmentBtn, teamSubTab === 'groupChat' && styles.subSegmentBtnActive]}
            onPress={() => setTeamSubTab('groupChat')}
          >
            <Ionicons 
              name="chatbubbles-outline" 
              size={15} 
              color={teamSubTab === 'groupChat' ? '#9A3412' : '#786558'} 
              style={{ marginRight: 6 }} 
            />
            <Text style={[styles.subSegmentText, teamSubTab === 'groupChat' && styles.subSegmentTextActive]}>
              Group Chat
            </Text>
          </TouchableOpacity>
        </View>

        {/* SUBTAB 1: TRAVELERS & RESPONSIBILITIES LIST */}
        {teamSubTab === 'roster' && (
          <View>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeader}>TRIP MEMBERS ({members.length})</Text>
              <Text style={styles.subHeaderHint}>Tap member to see duties</Text>
            </View>

            <View style={styles.cardContainer}>
              {members.map((mbr, idx) => (
                <TouchableOpacity 
                  key={mbr.id || idx} 
                  style={[styles.memberRowItem, idx < members.length - 1 && styles.itemDivider]}
                  activeOpacity={0.7}
                  onPress={() => setSelectedMemberModal(mbr)}
                >
                  <View style={[styles.memberAvatarWrap, { backgroundColor: mbr.color || '#9A3412' }]}>
                    <Text style={styles.memberAvatarInitials}>{mbr.avatar || 'T'}</Text>
                  </View>

                  <View style={styles.memberInfoCol}>
                    <View style={styles.memberNameRow}>
                      <Text style={styles.memberNameText}>{mbr.name}</Text>
                      {mbr.id === 'me' && (
                        <View style={styles.youPill}>
                          <Text style={styles.youPillText}>You</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.memberRoleText}>{mbr.role}</Text>
                    <View style={styles.memberDutySummaryRow}>
                      <Ionicons name="checkbox-outline" size={13} color="#9A3412" style={{ marginRight: 4 }} />
                      <Text style={styles.memberDutySummaryText}>
                        {(mbr.responsibilities || []).length} responsibilities assigned
                      </Text>
                    </View>
                  </View>

                  {mbr.id !== 'me' ? (
                    <TouchableOpacity 
                      style={styles.chatShortcutBtn}
                      onPress={(e) => {
                        e.stopPropagation();
                        setActiveDirectMember(mbr);
                      }}
                    >
                      <Ionicons name="chatbubble-ellipses" size={16} color="#9A3412" />
                    </TouchableOpacity>
                  ) : (
                    <Ionicons name="chevron-forward" size={16} color="#CBD5E1" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* SUBTAB 2: GROUP CHAT */}
        {teamSubTab === 'groupChat' && (
          <View>
            <Text style={styles.sectionHeader}>GROUP CHAT</Text>
            <View style={[styles.cardContainer, { padding: 14 }]}>
              {messages.map(msg => (
                <View key={msg.id} style={[styles.messageBubble, msg.user === 'You' ? styles.messageSelf : styles.messageOther]}>
                  {msg.user !== 'You' && <Text style={styles.messageAuthor}>{msg.user}</Text>}
                  <Text style={[styles.messageText, msg.user === 'You' && styles.messageTextSelf]}>{msg.text}</Text>
                </View>
              ))}

              {isTyping && (
                <View style={[styles.messageBubble, styles.messageOther, { paddingVertical: 8, paddingHorizontal: 12 }]}>
                  <Text style={styles.messageAuthor}>Kenji</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Ionicons name="chatbubble-ellipses-outline" size={15} color="#9A3412" style={{ marginRight: 6 }} />
                    <Text style={[styles.messageText, { fontStyle: 'italic', color: '#786558', fontSize: 12 }]}>typing reply...</Text>
                  </View>
                </View>
              )}

              <View style={styles.chatInputRow}>
                <TextInput
                  style={styles.chatInput}
                  placeholder="Send message to group..."
                  placeholderTextColor="#A8998C"
                  value={chatMessage}
                  onChangeText={setChatMessage}
                  onSubmitEditing={handleSendMessage}
                />
                <TouchableOpacity 
                  style={styles.chatSendBtn}
                  activeOpacity={0.8}
                  onPress={handleSendMessage}
                >
                  <Ionicons name="send" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.screenScroll} bounces={false}>
      {/* Top Hero Image Banner */}
      <ImageBackground 
        source={{ uri: trip.image }} 
        style={styles.heroBanner}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroOverlay}>
          {/* Top Bar with Back and Actions */}
          <View style={styles.heroTopBar}>
            <TouchableOpacity style={styles.heroIconBtn} onPress={() => navigation.goBack()}>
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={styles.heroDateBadge}>
              <Ionicons name="calendar-outline" size={13} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.heroDateText}>{trip.date}</Text>
            </View>
            <TouchableOpacity style={styles.heroIconBtn} onPress={() => alert('Trip saved to bookmarks')}>
              <Ionicons name="bookmark-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Hero Titles */}
          <View style={styles.heroBottomContent}>
            <Text style={styles.heroTitle}>{trip.title}</Text>
            <View style={styles.heroLocationRow}>
              <Ionicons name="location-sharp" size={15} color="#FFFFFF" style={{ marginRight: 4 }} />
              <Text style={styles.heroLocationText}>{trip.destination}</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* Screen View Mode Switcher (Renamed tab to "Trip Details" as requested) */}
      <View style={styles.segmentedTabsContainer}>
        <TouchableOpacity 
          style={[styles.segmentedTab, activeView === 'Overview' && styles.segmentedTabActive]}
          onPress={() => setActiveView('Overview')}
        >
          <Text style={[styles.segmentedTabText, activeView === 'Overview' && styles.segmentedTabTextActive]}>
            Overview
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.segmentedTab, activeView === 'Trip Details' && styles.segmentedTabActive]}
          onPress={() => setActiveView('Trip Details')}
        >
          <Text style={[styles.segmentedTabText, activeView === 'Trip Details' && styles.segmentedTabTextActive]}>
            Trip Details
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.segmentedTab, activeView === 'Team & Chat' && styles.segmentedTabActive]}
          onPress={() => setActiveView('Team & Chat')}
        >
          <Text style={[styles.segmentedTabText, activeView === 'Team & Chat' && styles.segmentedTabTextActive]}>
            Team & Chat
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Content Render */}
      {activeView === 'Overview' && renderOverviewScreen()}
      {activeView === 'Trip Details' && renderTripDetailsScreen()}
      {activeView === 'Team & Chat' && renderTeamScreen()}

      {/* MEMBER DUTIES & RESPONSIBILITIES MODAL */}
      <Modal 
        visible={!!selectedMemberModal} 
        transparent={true} 
        animationType="slide"
        onRequestClose={() => setSelectedMemberModal(null)}
      >
        <View style={styles.memberModalOverlay}>
          <TouchableOpacity 
            style={StyleSheet.absoluteFillObject} 
            activeOpacity={1}
            onPress={() => setSelectedMemberModal(null)} 
          />
          <View style={styles.memberModalSheet}>
            <View style={styles.dragHandle} />
            
            {/* Header */}
            <View style={styles.memberModalHeader}>
              <View style={[styles.memberModalAvatar, { backgroundColor: selectedMemberModal?.color || '#9A3412' }]}>
                <Text style={styles.memberModalAvatarText}>{selectedMemberModal?.avatar || 'T'}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.memberModalName}>{selectedMemberModal?.name}</Text>
                <Text style={styles.memberModalRole}>{selectedMemberModal?.role}</Text>
                <Text style={styles.memberModalHandle}>{selectedMemberModal?.handle} • {selectedMemberModal?.status}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedMemberModal(null)}>
                <Ionicons name="close-circle" size={26} color="#CBD5E1" />
              </TouchableOpacity>
            </View>

            {/* Responsibilities List */}
            <Text style={styles.dutiesSectionTitle}>ASSIGNED DUTIES & BOOKINGS</Text>
            <ScrollView style={{ maxHeight: 260 }} showsVerticalScrollIndicator={false}>
              {(selectedMemberModal?.responsibilities || []).map((duty, dIdx) => (
                <View key={dIdx} style={styles.dutyCard}>
                  <View style={styles.dutyTopRow}>
                    <View style={styles.dutyTypePill}>
                      <Text style={styles.dutyTypePillText}>{duty.type}</Text>
                    </View>
                    <View style={[styles.dutyStatusBadge, duty.status === 'Confirmed' || duty.status === 'Claimed' || duty.status === 'Done' ? styles.statusConfirmedBadge : styles.statusBookedBadge]}>
                      <Text style={styles.dutyStatusBadgeText}>{duty.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.dutyTitle}>{duty.title}</Text>
                  {duty.notes && <Text style={styles.dutyNotes}>{duty.notes}</Text>}
                </View>
              ))}
            </ScrollView>

            {/* 1-on-1 Direct Chat CTA Button */}
            {selectedMemberModal?.id !== 'me' ? (
              <TouchableOpacity 
                style={styles.directMessageActionBtn}
                activeOpacity={0.88}
                onPress={() => {
                  const mbr = selectedMemberModal;
                  setSelectedMemberModal(null);
                  setActiveDirectMember(mbr);
                }}
              >
                <Ionicons name="chatbubble-ellipses" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                <Text style={styles.directMessageActionBtnText}>
                  Direct Message {selectedMemberModal?.name?.split(' ')[0]}
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.ownProfileNote}>
                <Text style={styles.ownProfileNoteText}>This is your profile organizer overview.</Text>
              </View>
            )}
          </View>
        </View>
      </Modal>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screenScroll: {
    flex: 1,
    backgroundColor: '#FAF6EE', // Warm aesthetic cream background matching image
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAF6EE'
  },
  notFoundText: {
    color: '#2D1810',
    fontSize: 16
  },
  
  // Hero Section
  heroBanner: {
    width: '100%',
    height: 270,
  },
  heroImage: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(25, 12, 6, 0.40)', // Warm gradient tint
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 44 : 20,
    paddingBottom: 24,
  },
  heroTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroDateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 10, 5, 0.65)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  heroDateText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  heroBottomContent: {
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 27,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  heroLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroLocationText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
    opacity: 0.95,
  },

  // Segmented Bar
  segmentedTabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3ECE0',
    marginHorizontal: 18,
    marginTop: 14,
    marginBottom: 6,
    borderRadius: 12,
    padding: 3,
  },
  segmentedTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  segmentedTabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentedTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#786558',
  },
  segmentedTabTextActive: {
    color: '#9A3412',
    fontWeight: '700',
  },

  viewContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
  },

  // Metric Cards
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFDF8',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  metricIcon: {
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 3,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#786558',
  },

  // Section Headers
  sectionHeader: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412', // Warm rust uppercase
    letterSpacing: 1.2,
    marginBottom: 12,
    textTransform: 'uppercase',
  },

  // Flight Card
  flightCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    marginBottom: 16,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  flightCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  flightBadge: {
    backgroundColor: '#C2410C',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  flightBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  flightTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flightTimeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2D1810',
    marginLeft: 5,
  },
  flightTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 2,
  },
  flightStatus: {
    fontSize: 14,
    color: '#786558',
    fontWeight: '500',
    marginBottom: 14,
  },
  flightDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE0',
    borderBottomWidth: 1,
    borderBottomColor: '#F3ECE0',
    marginBottom: 10,
  },
  flightDetailsText: {
    fontSize: 13,
    color: '#2D1810',
    fontWeight: '600',
    marginLeft: 8,
  },
  upgradeNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upgradeNoticeText: {
    fontSize: 12,
    color: '#786558',
    marginLeft: 6,
  },

  // HAPPENING NOW Banner
  happeningNowCard: {
    backgroundColor: '#6E240D', // Deep terracotta brown
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#6E240D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  happeningLeft: {
    flex: 1,
  },
  happeningTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  yellowDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#FBBF24',
    marginRight: 6,
  },
  happeningTagText: {
    color: '#FBBF24',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  happeningTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  happeningSubtitle: {
    fontSize: 12,
    color: '#FED7AA',
    fontWeight: '500',
  },
  happeningArrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },

  // Timeline Stepper (Phone 2)
  timelineStepperContainer: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    position: 'relative',
    marginBottom: 6,
  },
  stepperDottedLine: {
    position: 'absolute',
    top: 36,
    left: 40,
    right: 40,
    height: 1,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderStyle: 'dashed',
    zIndex: 0,
  },
  stepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    zIndex: 1,
  },
  stepperNode: {
    alignItems: 'center',
    width: 70,
  },
  stepperCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  stepperCircleActive: {
    backgroundColor: '#C2410C',
    shadowColor: '#C2410C',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  stepperCircleInactive: {
    backgroundColor: '#FFFDF8',
    borderWidth: 1.5,
    borderColor: '#EFE2CE',
  },
  stepperTime: {
    fontSize: 12,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 2,
  },
  stepperSubtext: {
    fontSize: 10,
    fontWeight: '600',
    color: '#786558',
    textAlign: 'center',
  },

  // Weekly Forecast Strip
  forecastStrip: {
    paddingVertical: 4,
    paddingRight: 10,
  },
  forecastCard: {
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginRight: 10,
    width: 95,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  forecastDay: {
    fontSize: 12,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 8,
  },
  forecastIconWrapper: {
    marginVertical: 4,
  },
  forecastTemp: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412',
    marginTop: 4,
    marginBottom: 2,
  },
  forecastCondition: {
    fontSize: 10,
    color: '#786558',
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 6,
    height: 26,
  },
  forecastPopBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  forecastPopText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0284C7',
  },

  // Activities List
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  activityNumberPill: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F3ECE0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityNumberText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412',
  },
  activityDetails: {
    flex: 1,
  },
  activityTitleRow: {
    marginBottom: 4,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D1810',
  },
  activityMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityTime: {
    fontSize: 12,
    color: '#786558',
    fontWeight: '600',
    marginRight: 8,
  },
  categoryPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#B45309',
  },
  activityStatusTag: {
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginLeft: 8,
  },
  activityStatusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2D1810',
  },

  // Dining Items
  diningHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  diningTag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  diningTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#B45309',
  },

  // Packing Checklist
  packingItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#D4C4B0',
    backgroundColor: '#FAF6EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#9A3412',
    borderColor: '#9A3412',
  },
  packingTextWrap: {
    flex: 1,
  },
  packingItemText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2D1810',
  },
  packingItemTextChecked: {
    color: '#A8998C',
    textDecorationLine: 'line-through',
  },
  packingCategoryText: {
    fontSize: 11,
    color: '#9A3412',
    fontWeight: '600',
    marginTop: 2,
  },

  // Lodging Card
  lodgingCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  lodgingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  lodgingIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lodgingName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2D1810',
  },
  lodgingRoom: {
    fontSize: 12,
    color: '#786558',
    marginTop: 2,
  },
  lodgingAddressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE0',
    borderBottomWidth: 1,
    borderBottomColor: '#F3ECE0',
    marginBottom: 12,
  },
  lodgingAddress: {
    fontSize: 12,
    color: '#786558',
    flex: 1,
  },
  lodgingTimesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lodgingTimeBox: {
    flex: 1,
    alignItems: 'center',
  },
  lodgingTimeLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9A3412',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  lodgingTimeValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2D1810',
  },

  // Shared Card Container (Essential Info & Dining Highlights)
  cardContainer: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    paddingHorizontal: 16,
    paddingVertical: 6,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  itemDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3ECE0',
  },

  // Essential Info Items
  infoItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  infoIconSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D1810',
    marginBottom: 2,
  },
  infoItemDesc: {
    fontSize: 12,
    color: '#786558',
    lineHeight: 17,
  },

  // Dining Items
  diningItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  diningIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  diningTextContainer: {
    flex: 1,
  },
  diningItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D1810',
  },
  diningItemDesc: {
    fontSize: 12,
    color: '#786558',
    lineHeight: 17,
    marginTop: 2,
  },

  // Logistics & Chat
  logisticsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  logisticsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D1810',
  },
  logisticsAssignee: {
    fontSize: 12,
    color: '#786558',
    marginTop: 2,
  },
  logisticsStatusPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  logisticsStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },

  messageBubble: {
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
    maxWidth: '85%',
  },
  messageOther: {
    backgroundColor: '#F3ECE0',
    alignSelf: 'flex-start',
  },
  messageSelf: {
    backgroundColor: '#6E240D',
    alignSelf: 'flex-end',
  },
  messageAuthor: {
    fontSize: 10,
    fontWeight: '700',
    color: '#9A3412',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  messageText: {
    fontSize: 13,
    color: '#2D1810',
  },
  messageTextSelf: {
    color: '#FFFFFF',
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE0',
    paddingTop: 10,
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 13,
    color: '#2D1810',
  },
  chatSendBtn: {
    marginLeft: 8,
    backgroundColor: '#6E240D',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Quick Actions Hub
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  quickActionTile: {
    flex: 1,
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 3,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  quickActionIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 1,
  },
  quickActionSub: {
    fontSize: 9,
    color: '#786558',
    fontWeight: '500',
  },

  // Group Budget Overview Card
  overviewBudgetCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 16,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  overviewBudgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  overviewBudgetLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#786558',
    letterSpacing: 0.8,
  },
  overviewBudgetValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2D1810',
    marginTop: 2,
  },
  overviewBudgetTotal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#786558',
  },
  budgetPercentBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  budgetPercentText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#15803D',
  },
  budgetProgressTrack: {
    height: 8,
    backgroundColor: '#F3ECE0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 14,
  },
  budgetProgressFill: {
    height: '100%',
    backgroundColor: '#9A3412',
    borderRadius: 4,
  },
  budgetCategoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  budgetChip: {
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 6,
  },
  budgetChipLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2D1810',
  },

  // Travel Companions
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  sectionHeaderLink: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412',
  },
  companionsCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 16,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  companionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companionAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  companionAvatarText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  companionNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  companionName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2D1810',
    marginRight: 8,
  },
  organizerBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
  },
  organizerBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#15803D',
  },
  companionRole: {
    fontSize: 12,
    color: '#786558',
    fontWeight: '500',
  },
  companionDivider: {
    height: 1,
    backgroundColor: '#F3ECE0',
    marginVertical: 12,
  },

  // Local Pulse
  localPulseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  pulseCard: {
    width: '48%',
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  pulseTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#786558',
    letterSpacing: 0.5,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  pulseValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2D1810',
    marginBottom: 1,
  },
  pulseSub: {
    fontSize: 11,
    color: '#9A3412',
    fontWeight: '600',
  },

  // Day 1 Preview
  dayPreviewCard: {
    backgroundColor: '#FFFDF8',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EFE2CE',
    padding: 16,
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  dayPreviewStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  previewStepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9A3412',
    marginRight: 10,
  },
  previewStepTime: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412',
    width: 68,
  },
  previewStepText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2D1810',
    flex: 1,
  },
  viewFullItineraryBtn: {
    marginTop: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE0',
    alignItems: 'center',
  },
  viewFullItineraryText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9A3412',
  },

  // Team & Chat Sub-Segment Row
  subSegmentRow: {
    flexDirection: 'row',
    backgroundColor: '#F3ECE0',
    borderRadius: 12,
    padding: 3,
    marginBottom: 16,
  },
  subSegmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
  },
  subSegmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#2D1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  subSegmentText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#786558',
  },
  subSegmentTextActive: {
    color: '#9A3412',
    fontWeight: '700',
  },
  subHeaderHint: {
    fontSize: 11,
    fontWeight: '600',
    color: '#786558',
  },

  // Member Roster Items
  memberRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  memberAvatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  memberAvatarInitials: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  memberInfoCol: {
    flex: 1,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  memberNameText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2D1810',
    marginRight: 6,
  },
  youPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  youPillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#B45309',
  },
  memberRoleText: {
    fontSize: 12,
    color: '#786558',
    fontWeight: '500',
    marginBottom: 4,
  },
  memberDutySummaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberDutySummaryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A3412',
  },
  chatShortcutBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  // Direct 1-on-1 Chat Styles
  directChatHeaderBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  directBackBtn: {
    padding: 6,
    marginRight: 6,
  },
  directMemberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  directMemberAvatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  directChatName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2D1810',
  },
  directChatRole: {
    fontSize: 11,
    color: '#786558',
    fontWeight: '500',
  },
  directOnlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#15803D',
    marginRight: 5,
  },
  directOnlineText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#15803D',
  },
  directChatNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF3C7',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  directChatNoticeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A3412',
  },

  // Member Duties Modal
  memberModalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(25, 12, 6, 0.6)',
  },
  memberModalSheet: {
    backgroundColor: '#FFFDF8',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    paddingTop: 12,
    paddingHorizontal: 22,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#EFE2CE',
  },
  memberModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  memberModalAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberModalAvatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  memberModalName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2D1810',
  },
  memberModalRole: {
    fontSize: 12,
    color: '#9A3412',
    fontWeight: '700',
    marginTop: 2,
  },
  memberModalHandle: {
    fontSize: 11,
    color: '#786558',
    marginTop: 2,
  },
  dutiesSectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9A3412',
    letterSpacing: 1,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  dutyCard: {
    backgroundColor: '#FAF6EE',
    borderWidth: 1,
    borderColor: '#EFE2CE',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  dutyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  dutyTypePill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  dutyTypePillText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B45309',
    textTransform: 'uppercase',
  },
  dutyStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusConfirmedBadge: {
    backgroundColor: '#DCFCE7',
  },
  statusBookedBadge: {
    backgroundColor: '#E0F2FE',
  },
  dutyStatusBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#15803D',
  },
  dutyTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2D1810',
    marginBottom: 3,
  },
  dutyNotes: {
    fontSize: 11,
    color: '#786558',
    lineHeight: 15,
  },
  directMessageActionBtn: {
    backgroundColor: '#9A3412',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
    shadowColor: '#9A3412',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  directMessageActionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  ownProfileNote: {
    backgroundColor: '#FAF6EE',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  ownProfileNoteText: {
    fontSize: 12,
    color: '#786558',
    fontWeight: '600',
  },
});
