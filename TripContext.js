import React, { createContext, useState } from 'react';
import { calculateDaysLeft } from '../utils/dateUtils';

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([
    {
      id: '1',
      title: 'Kyoto Autumn Escape',
      destination: 'Kyoto, Japan',
      startDate: '2026-11-26',
      date: 'Nov 26 - Dec 3, 2026',
      totalBudget: '$2,450',
      travelers: 4,
      status: 'CONFIRMED',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
      currentDetails: {
        type: 'FLIGHT',
        time: '08:45 AM',
        title: 'Flight JL 408',
        status: 'Boarding',
        seatInfo: 'Terminal 2 • Gate A4 • Seat 12A',
        upgradeNote: 'First class upgrade available'
      },
      happeningNow: {
        statusText: 'HAPPENING NOW',
        title: 'On route to Kyoto',
        subtitle: 'Arriving in 45 mins'
      },
      lodging: {
        name: 'Gion Hatanaka Ryokan',
        address: 'Yasaka Jinja Minamimon-mae, Higashiyama, Kyoto',
        checkIn: '3:00 PM',
        checkOut: '11:00 AM',
        reservationId: 'GH-8921-A',
        roomType: 'Traditional Tatami Suite with Onsen View'
      },
      membersList: [
        {
          id: 'm1',
          name: 'Kenji Sato',
          handle: '@kenji_s',
          avatar: 'KS',
          color: '#D97706',
          role: 'Logistics & Transit Lead 🚆',
          status: 'Online • In Transit',
          phone: '+81 90-1234-5678',
          email: 'kenji.sato@togetherwego.app',
          responsibilities: [
            { type: 'Transport', title: 'JR 7-Day Pass Exchange Orders', status: 'Claimed', notes: 'Pick up at Terminal 2 JR East counter' },
            { type: 'Tech', title: 'Ninja Pocket Wi-Fi Router (Unlimited)', status: 'Picked Up', notes: 'Battery pack & adapters included' },
            { type: 'Transit', title: 'Haruka Express Train Tickets to Kyoto', status: 'Reserved', notes: 'Seats 14A & 14B reserved for 11:15 AM departure' }
          ],
          initialMessages: [
            { id: 1, user: 'Kenji Sato', text: 'Hey Harshith! I just picked up our JR passes at Terminal 2. Let me know when you land!' }
          ]
        },
        {
          id: 'm2',
          name: 'Aoi Takahashi',
          handle: '@aoi_kyoto',
          avatar: 'AT',
          color: '#9A3412',
          role: 'Accommodations & Ryokan Host 🏯',
          status: 'Available',
          phone: '+81 80-9876-5432',
          email: 'aoi.t@togetherwego.app',
          responsibilities: [
            { type: 'Stay', title: 'Gion Hatanaka Ryokan Tatami Suite', status: 'Confirmed', notes: 'Confirmation #GH-8921-A. Check-in at 3:00 PM' },
            { type: 'Luggage', title: 'Early Luggage Drop-off', status: 'Arranged', notes: 'Front desk holding bags from 10:00 AM' },
            { type: 'Culture', title: 'Traditional Kaiseki In-Room Dinner', status: 'Booked', notes: 'Seasonal 9-course menu served at 7:00 PM' }
          ],
          initialMessages: [
            { id: 1, user: 'Aoi Takahashi', text: 'Konnichiwa! I confirmed our Ryokan rooms in Gion. The hot spring baths are open 24/7 for guests.' }
          ]
        },
        {
          id: 'm3',
          name: 'Maya Patel',
          handle: '@maya_explores',
          avatar: 'MP',
          color: '#0284C7',
          role: 'Dining & Excursions Lead 🍜',
          status: 'Online',
          phone: '+1 (555) 789-0123',
          email: 'maya.p@togetherwego.app',
          responsibilities: [
            { type: 'Dining', title: 'Kichi Kichi Omurice Dinner Reservation', status: 'Reserved', notes: 'Table for 4 at 7:30 PM. ¥3,500/person' },
            { type: 'Excursion', title: 'Fushimi Inari Sunrise Hike Passes', status: 'Confirmed', notes: 'Meet at 6:30 AM before tourist crowds arrive' },
            { type: 'Culture', title: 'Matcha Tea Ceremony Workshop in Uji', status: 'Booked', notes: 'Private tea master workshop at 2:00 PM' }
          ],
          initialMessages: [
            { id: 1, user: 'Maya Patel', text: 'Hey Harshith! I snagged the Kichi Kichi Omurice reservation! Make sure to come with an empty stomach.' }
          ]
        },
        {
          id: 'me',
          name: 'Harshith Kumar (You)',
          handle: '@harshith_travels',
          avatar: 'HK',
          color: '#2D1810',
          role: 'Trip Organizer 👑',
          status: 'Active',
          phone: '+1 (555) 234-5678',
          email: 'harshith@togetherwego.app',
          responsibilities: [
            { type: 'Flights', title: 'International Flight JL 408', status: 'Boarding', notes: 'Terminal 2 • Gate A4 • Seat 12A' },
            { type: 'Finance', title: 'Group Budget & Expense Pool', status: 'Active', notes: '$340 pool balance managed' },
            { type: 'Documents', title: 'Visit Japan Web QR Entry Code', status: 'Completed', notes: 'Fast-track customs pass generated' }
          ],
          initialMessages: []
        }
      ],
      timelineJourney: [
        { id: '1', time: '08:45', icon: 'airplane', active: true, label: 'Flight JL 408' },
        { id: '2', time: '04:30', icon: 'flash', active: false, label: 'Express Train' },
        { id: '3', time: '06:00', icon: 'business', active: false, label: 'Ryokan Check-in' },
        { id: '4', time: '09:00', icon: 'moon', active: false, label: 'Evening Stroll' },
      ],
      weeklyForecast: [
        { day: 'Thu 26', temp: '21° / 11°', icon: 'sunny-outline', condition: 'Sunny & Crisp', pop: '0%' },
        { day: 'Fri 27', temp: '19° / 10°', icon: 'partly-sunny-outline', condition: 'Mild Autumn', pop: '10%' },
        { day: 'Sat 28', temp: '18° / 9°', icon: 'cloud-outline', condition: 'Overcast', pop: '20%' },
        { day: 'Sun 29', temp: '20° / 12°', icon: 'sunny-outline', condition: 'Clear Skies', pop: '5%' },
        { day: 'Mon 30', temp: '17° / 8°', icon: 'rainy-outline', condition: 'Light Showers', pop: '40%' },
        { day: 'Tue 01', temp: '18° / 9°', icon: 'sunny-outline', condition: 'Sunny Morning', pop: '0%' },
        { day: 'Wed 02', temp: '19° / 10°', icon: 'partly-sunny-outline', condition: 'Pleasant', pop: '15%' }
      ],
      activities: [
        { id: '1', title: 'Fushimi Inari Sunrise Torii Hike', time: 'Day 1 • 06:30 AM', category: 'Sightseeing', status: 'Confirmed', badge: 'High Priority' },
        { id: '2', title: 'Private Matcha Tea Ceremony', time: 'Day 2 • 02:00 PM', category: 'Culture', status: 'Booked', badge: 'Tickets Ready' },
        { id: '3', title: 'Arashiyama Bamboo Grove Walk', time: 'Day 3 • 09:00 AM', category: 'Nature', status: 'Planned', badge: 'Free Entry' },
        { id: '4', title: 'Kiyomizu-dera Evening Illumination', time: 'Day 4 • 06:00 PM', category: 'Sightseeing', status: 'Confirmed', badge: 'Night Pass' }
      ],
      diningHighlights: [
        { id: '1', title: 'Day 1: Kichi Kichi Omurice', desc: 'Famous for hand-fried omelettes. ¥3,500/person', icon: 'restaurant-outline', tag: 'Dinner' },
        { id: '2', title: 'Day 2: Gion District Kaiseki Tour', desc: 'Traditional 9-course seasonal kaiseki dinner.', icon: 'cafe-outline', tag: 'Reservation' },
        { id: '3', title: 'Day 3: Nishiki Market Street Food', desc: 'Fresh grilled mochi, matcha dango, and fresh tofu.', icon: 'restaurant-outline', tag: 'Lunch' }
      ],
      packingList: [
        { id: '1', item: 'Passports & JR Rail Pass Exchange Orders', category: 'Documents', checked: true },
        { id: '2', item: 'Comfortable walking shoes for temple stairs', category: 'Apparel', checked: true },
        { id: '3', item: 'Light thermal layers & autumn scarf', category: 'Apparel', checked: false },
        { id: '4', item: 'Pocket Wi-Fi & Japanese power plug adapters', category: 'Electronics', checked: false },
        { id: '5', item: 'Yen cash for street vendors & coin lockers', category: 'Currency', checked: true },
        { id: '6', item: 'Compact umbrella & rain jacket', category: 'Gear', checked: false }
      ],
      localTips: [
        { id: '1', icon: 'card-outline', title: 'IC Transit Cards', desc: 'Add Suica or ICOCA to your Apple Wallet for instant tap-and-go subway and bus rides.' },
        { id: '2', icon: 'cash-outline', title: 'Cash Culture', desc: 'Small shrines and mom-and-pop restaurants only take Japanese Yen cash.' },
        { id: '3', icon: 'footsteps-outline', title: 'Shoe Etiquette', desc: 'Wear socks that look nice; you will remove shoes at temples and traditional ryokans.' },
        { id: '4', icon: 'call-outline', title: 'Emergency Contacts', desc: 'Police: 110 • Ambulance/Fire: 119 • Japan Tourist Hotline: 050-3816-2720.' }
      ],
      logistics: [
        { id: '1', item: 'JR Pass Rail Vouchers', assignee: 'Kenji', status: 'Confirmed' },
        { id: '2', item: 'Pocket Wi-Fi Device', assignee: 'Me', status: 'Picked Up' },
        { id: '3', item: 'Kiyomizu-dera Temple Passes', assignee: 'Kenji', status: 'Booked' }
      ],
      messages: [
        { id: 1, user: 'Kenji', text: 'Just picked up our JR passes at Terminal 2!' },
        { id: 2, user: 'You', text: 'Boarding JL 408 now, see you in Kyoto!' }
      ]
    },
    {
      id: '2',
      title: 'Aspen Winter Expedition',
      destination: 'Aspen, Colorado',
      startDate: '2026-12-05',
      date: 'Dec 5 - Dec 12, 2026',
      totalBudget: '$4,600',
      travelers: 6,
      status: 'CONFIRMED',
      image: 'https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=1200&auto=format&fit=crop',
      currentDetails: {
        type: 'LODGING',
        time: '03:00 PM',
        title: 'The Little Nell Chalet',
        status: 'Reserved',
        seatInfo: '675 E Durant Ave • Chalet 4',
        upgradeNote: 'Complimentary ski shuttle & gear locker'
      },
      happeningNow: {
        statusText: 'PLANNING',
        title: 'Ski Pass Reservation',
        subtitle: 'Epic Pass activated for 6'
      },
      lodging: {
        name: 'The Little Nell Chalet',
        address: '675 E Durant Ave, Aspen, CO 81611',
        checkIn: '4:00 PM',
        checkOut: '11:00 AM',
        reservationId: 'LN-7720-CO',
        roomType: 'Luxury 3-Bedroom Alpine Chalet with Hot Tub'
      },
      membersList: [
        {
          id: 'aspen1',
          name: 'Sarah Lin',
          handle: '@sarah_skis',
          avatar: 'SL',
          color: '#0284C7',
          role: 'Gear & Chalet Coordinator ⛷️',
          status: 'Online',
          phone: '+1 (555) 345-6789',
          email: 'sarah.lin@togetherwego.app',
          responsibilities: [
            { type: 'Gear', title: 'Ski & Snowboard Equipment Rentals', status: 'Reserved', notes: 'Reserved at Aspen Mountain Sports' },
            { type: 'Chalet', title: 'Little Nell Chalet Check-in', status: 'Confirmed', notes: 'Confirmation #LN-7720-CO' }
          ],
          initialMessages: [
            { id: 1, user: 'Sarah Lin', text: 'Hey Harshith! All ski gear rentals are secured for everyone.' }
          ]
        },
        {
          id: 'aspen2',
          name: 'David Miller',
          handle: '@david_m',
          avatar: 'DM',
          color: '#15803D',
          role: 'Transport & Shuttle Lead 🚐',
          status: 'Online',
          phone: '+1 (555) 456-7890',
          email: 'david.m@togetherwego.app',
          responsibilities: [
            { type: 'Transit', title: 'Denver to Aspen Snow Shuttle', status: 'Booked', notes: 'Pick-up at DIA Terminal West' },
            { type: 'Supplies', title: 'Cabin Firewood & Hot Cocoa Run', status: 'In Progress', notes: 'Stocking up groceries on arrival' }
          ],
          initialMessages: [
            { id: 1, user: 'David Miller', text: 'Hey Harshith! I booked our private snow shuttle from Denver. See you soon!' }
          ]
        }
      ],
      timelineJourney: [
        { id: '1', time: '09:15', icon: 'airplane', active: true, label: 'Flight UA 512' },
        { id: '2', time: '01:30', icon: 'car', active: false, label: 'Snow Shuttle' },
        { id: '3', time: '03:00', icon: 'business', active: false, label: 'Chalet Check-in' },
        { id: '4', time: '06:30', icon: 'flame', active: false, label: 'Fireside Apres-Ski' },
      ],
      weeklyForecast: [
        { day: 'Sat 05', temp: '-2° / -9°', icon: 'snow-outline', condition: 'Heavy Powder', pop: '80%' },
        { day: 'Sun 06', temp: '0° / -8°', icon: 'snow-outline', condition: 'Flurries', pop: '60%' },
        { day: 'Mon 07', temp: '2° / -7°', icon: 'sunny-outline', condition: 'Bluebird Day', pop: '10%' },
        { day: 'Tue 08', temp: '1° / -6°', icon: 'partly-sunny-outline', condition: 'Crisp & Clear', pop: '15%' },
        { day: 'Wed 09', temp: '-3° / -11°', icon: 'snow-outline', condition: 'Fresh Snow', pop: '75%' },
        { day: 'Thu 10', temp: '3° / -5°', icon: 'sunny-outline', condition: 'Sunny Slopes', pop: '5%' },
        { day: 'Fri 11', temp: '1° / -8°', icon: 'cloud-outline', condition: 'Overcast Peak', pop: '20%' }
      ],
      activities: [
        { id: '1', title: 'Aspen Mountain Morning Ski Run', time: 'Day 1 • 08:30 AM', category: 'Skiing', status: 'Booked', badge: 'Epic Pass' },
        { id: '2', title: 'Snowmobile Tour to Maroon Bells', time: 'Day 2 • 01:00 PM', category: 'Adventure', status: 'Confirmed', badge: 'Guided' },
        { id: '3', title: 'Apres-Ski at Ajax Tavern', time: 'Day 3 • 04:30 PM', category: 'Social', status: 'Planned', badge: 'Patio Firepit' },
        { id: '4', title: 'Hot Springs Evening Soak', time: 'Day 4 • 07:00 PM', category: 'Relaxation', status: 'Confirmed', badge: 'Reserved' }
      ],
      diningHighlights: [
        { id: '1', title: 'Day 1: Cloud Nine Alpine Bistro', desc: 'Raclette, fondue, and champagne at 10,900 ft.', icon: 'restaurant-outline', tag: 'On-Mountain' },
        { id: '2', title: 'Day 2: Victoria’s Espresso Bar', desc: 'Artisan hot cocoa, espresso, and warm morning pastries.', icon: 'cafe-outline', tag: 'Breakfast' },
        { id: '3', title: 'Day 3: Matsuhisa Aspen', desc: 'Chef Nobu’s sushi inside a historic 120-year-old Victorian house.', icon: 'restaurant-outline', tag: 'Dinner' }
      ],
      packingList: [
        { id: '1', item: 'Thermal base layers & Merino wool socks', category: 'Apparel', checked: true },
        { id: '2', item: 'Polarized ski goggles & helmet', category: 'Gear', checked: true },
        { id: '3', item: 'Waterproof insulated ski jacket & bibs', category: 'Apparel', checked: false },
        { id: '4', item: 'Hand warmers & heavy duty winter mittens', category: 'Gear', checked: false },
        { id: '5', item: 'Electrolyte packets for high altitude', category: 'Health', checked: true }
      ],
      localTips: [
        { id: '1', icon: 'water-outline', title: 'Altitude Acclimation', desc: 'Drink 2x more water than usual. Aspen sits at 8,000 feet above sea level.' },
        { id: '2', icon: 'bus-outline', title: 'Free Town Shuttles', desc: 'RFTA shuttles connecting Aspen, Highlands, and Snowmass are 100% free.' }
      ],
      logistics: [
        { id: '1', item: 'Ski & Snowboard Equipment', assignee: 'Sarah', status: 'Reserved' },
        { id: '2', item: 'Cabin Grocery Run', assignee: 'David', status: 'Assigned' }
      ],
      messages: [
        { id: 1, user: 'Sarah', text: 'Lift tickets confirmed for everyone!' },
        { id: 2, user: 'David', text: 'Stocking up the cabin with hot cocoa and snacks.' }
      ]
    },
    {
      id: '3',
      title: 'Hawaii Ocean Retreat',
      destination: 'Maui, Hawaii',
      startDate: '2027-07-10',
      date: 'Jul 10 - Jul 17, 2027',
      totalBudget: '$3,800',
      travelers: 4,
      status: 'PLANNING',
      image: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?q=80&w=1200&auto=format&fit=crop',
      currentDetails: {
        type: 'FLIGHT',
        time: '11:20 AM',
        title: 'Flight HA 22',
        status: 'On Time',
        seatInfo: 'Terminal 3 • Gate C12 • Seat 14B',
        upgradeNote: 'Free checked bags included'
      },
      happeningNow: {
        statusText: 'UPCOMING',
        title: 'Packing Luggage',
        subtitle: 'Pre-flight check in 2 days'
      },
      lodging: {
        name: 'Andaz Maui at Wailea Resort',
        address: '3550 Wailea Alanui Dr, Wailea, HI 96753',
        checkIn: '4:00 PM',
        checkOut: '11:00 AM',
        reservationId: 'AM-9912-HI',
        roomType: 'Ocean View Villa with Plunge Pool'
      },
      membersList: [
        {
          id: 'hi1',
          name: 'Alice Chen',
          handle: '@alice_c',
          avatar: 'AC',
          color: '#0284C7',
          role: 'Ocean Excursions Lead 🤿',
          status: 'Online',
          phone: '+1 (555) 567-8901',
          email: 'alice.c@togetherwego.app',
          responsibilities: [
            { type: 'Excursion', title: 'Molokini Catamaran Snorkel Charter', status: 'Booked', notes: 'Departure at 7:00 AM from Maalaea Harbor' },
            { type: 'Gear', title: 'Scuba & Snorkel Rental Sets', status: 'Confirmed', notes: 'Reserved for 4 adults' }
          ],
          initialMessages: [
            { id: 1, user: 'Alice Chen', text: 'Hey Harshith! The catamaran charter is booked for Day 1 morning.' }
          ]
        },
        {
          id: 'hi2',
          name: 'Bob Martinez',
          handle: '@bob_m',
          avatar: 'BM',
          color: '#D97706',
          role: 'Vehicle & Road Trip Lead 🚙',
          status: 'Online',
          phone: '+1 (555) 678-9012',
          email: 'bob.m@togetherwego.app',
          responsibilities: [
            { type: 'Transport', title: 'Jeep Wrangler 4x4 Rental', status: 'Booked', notes: 'Avis Kahului Airport pick-up' },
            { type: 'Permit', title: 'Haleakala National Park Sunrise Pass', status: 'Confirmed', notes: 'Vehicle entry voucher printed' }
          ],
          initialMessages: [
            { id: 1, user: 'Bob Martinez', text: 'Hey Harshith! Jeep Wrangler reservation is locked in. Ready for Road to Hana!' }
          ]
        }
      ],
      timelineJourney: [
        { id: '1', time: '11:20', icon: 'airplane', active: true, label: 'Flight HA 22' },
        { id: '2', time: '02:45', icon: 'car', active: false, label: 'Jeep Rental' },
        { id: '3', time: '04:30', icon: 'business', active: false, label: 'Resort Check-in' },
        { id: '4', time: '07:00', icon: 'restaurant', active: false, label: 'Sunset Luau' },
      ],
      weeklyForecast: [
        { day: 'Sat 10', temp: '29° / 22°', icon: 'sunny-outline', condition: 'Sunny & Breezy', pop: '5%' },
        { day: 'Sun 11', temp: '30° / 23°', icon: 'sunny-outline', condition: 'Golden Sunset', pop: '0%' },
        { day: 'Mon 12', temp: '28° / 22°', icon: 'rainy-outline', condition: 'Brief Morning Shower', pop: '35%' },
        { day: 'Tue 13', temp: '29° / 22°', icon: 'sunny-outline', condition: 'Warm & Tropical', pop: '10%' },
        { day: 'Wed 14', temp: '31° / 24°', icon: 'sunny-outline', condition: 'Clear Water', pop: '0%' },
        { day: 'Thu 15', temp: '29° / 23°', icon: 'partly-sunny-outline', condition: 'Gentle Trade Winds', pop: '15%' },
        { day: 'Fri 16', temp: '30° / 23°', icon: 'sunny-outline', condition: 'Sunny', pop: '5%' }
      ],
      activities: [
        { id: '1', title: 'Molokini Crater Snorkel Charter', time: 'Day 1 • 07:00 AM', category: 'Ocean', status: 'Booked', badge: 'Catamaran' },
        { id: '2', title: 'Road to Hana Scenic Drive & Waterfalls', time: 'Day 2 • 06:00 AM', category: 'Road Trip', status: 'Planned', badge: 'Jeep Wrangler' },
        { id: '3', title: 'Haleakala Volcano Sunset Experience', time: 'Day 3 • 05:00 PM', category: 'Sightseeing', status: 'Confirmed', badge: 'National Park' }
      ],
      diningHighlights: [
        { id: '1', title: 'Day 1: Mama’s Fish House', desc: 'Fresh local catch of the day by the beach.', icon: 'restaurant-outline', tag: 'Dinner' },
        { id: '2', title: 'Day 2: Paia Bay Coffee & Bar', desc: 'Acai bowls, avocado toast, and iced Kona espresso.', icon: 'cafe-outline', tag: 'Brunch' },
        { id: '3', title: 'Day 3: Merriman’s Sunset Dinner', desc: 'Farm-to-table cuisine with panoramic ocean views.', icon: 'restaurant-outline', tag: 'Fine Dining' }
      ],
      packingList: [
        { id: '1', item: 'Reef-safe sunscreen (SPF 50+)', category: 'Health', checked: true },
        { id: '2', item: 'Snorkel set & waterproof phone pouch', category: 'Gear', checked: true },
        { id: '3', item: 'Water shoes for rocky coral beaches', category: 'Apparel', checked: false },
        { id: '4', item: 'Light jackets for Haleakala summit (35°F at top!)', category: 'Apparel', checked: false }
      ],
      localTips: [
        { id: '1', icon: 'shield-checkmark-outline', title: 'Reef Protection', desc: 'Hawaii law strictly requires reef-safe sunscreen without oxybenzone.' },
        { id: '2', icon: 'car-outline', title: 'Road to Hana Advice', desc: 'Download offline Google Maps; cellular reception cuts out completely.' }
      ],
      logistics: [
        { id: '1', item: '4WD Jeep Wrangler Rental', assignee: 'Bob', status: 'Booked' },
        { id: '2', item: 'Scuba Diving Gear', assignee: 'Alice', status: 'Pending' }
      ],
      messages: [
        { id: 1, user: 'Alice', text: 'Has everyone finalized their flights?' },
        { id: 2, user: 'Bob', text: 'Booked mine yesterday. I will be driving the rental Jeep.' }
      ]
    }
  ]);

  const addTrip = (trip) => {
    const newTrip = {
      ...trip,
      id: Math.random().toString(),
      status: 'PLANNING',
      destination: trip.destination || trip.title,
      totalBudget: trip.budget ? `$${trip.budget}` : '$2,000',
      travelers: trip.members || 2,
      startDate: trip.startDate || '2027-01-15',
      date: trip.date || 'Jan 15 - Jan 22, 2027',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop',
      currentDetails: {
        type: 'LOGISTICS',
        time: 'TBD',
        title: 'Trip Kickoff',
        status: 'In Progress',
        seatInfo: 'Check group chat for details',
        upgradeNote: 'All members invited'
      },
      happeningNow: {
        statusText: 'JUST CREATED',
        title: 'Planning phase active',
        subtitle: 'Add items and coordinate'
      },
      lodging: {
        name: 'Accommodations TBD',
        address: trip.destination || trip.title,
        checkIn: '3:00 PM',
        checkOut: '11:00 AM',
        reservationId: 'PENDING',
        roomType: 'Standard Group Suite'
      },
      membersList: [
        {
          id: 'me',
          name: 'Harshith Kumar (You)',
          handle: '@harshith_travels',
          avatar: 'HK',
          color: '#2D1810',
          role: 'Trip Organizer 👑',
          status: 'Active',
          responsibilities: [
            { type: 'General', title: 'Initial Trip Setup', status: 'Done', notes: 'Trip initialized' }
          ],
          initialMessages: []
        }
      ],
      timelineJourney: [
        { id: '1', time: '09:00', icon: 'airplane', active: true, label: 'Departure' },
        { id: '2', time: '01:00', icon: 'car', active: false, label: 'Transit' },
        { id: '3', time: '04:00', icon: 'business', active: false, label: 'Check-in' },
      ],
      weeklyForecast: [
        { day: 'Day 1', temp: '22° / 14°', icon: 'sunny-outline', condition: 'Sunny', pop: '5%' },
        { day: 'Day 2', temp: '23° / 15°', icon: 'partly-sunny-outline', condition: 'Pleasant', pop: '10%' },
        { day: 'Day 3', temp: '21° / 13°', icon: 'cloud-outline', condition: 'Mild', pop: '20%' },
        { day: 'Day 4', temp: '24° / 15°', icon: 'sunny-outline', condition: 'Clear', pop: '0%' }
      ],
      activities: [
        { id: '1', title: 'Welcome Group Gathering', time: 'Day 1 • 05:00 PM', category: 'Social', status: 'Planned', badge: 'All Welcome' },
        { id: '2', title: 'City Walking Tour', time: 'Day 2 • 10:00 AM', category: 'Sightseeing', status: 'Planned', badge: 'Walking' }
      ],
      diningHighlights: [
        { id: '1', title: 'Day 1: Welcome Dinner', desc: 'Explore top culinary hotspots in the city.', icon: 'restaurant-outline', tag: 'Group' }
      ],
      packingList: [
        { id: '1', item: 'Personal Identification & Tickets', category: 'Documents', checked: true },
        { id: '2', item: 'Phone charger & power bank', category: 'Electronics', checked: false }
      ],
      localTips: [
        { id: '1', icon: 'information-circle-outline', title: 'Local Advice', desc: 'Check local guidelines and keep emergency contacts handy.' }
      ],
      logistics: [],
      messages: []
    };
    setTrips([newTrip, ...trips]);
  };

  return (
    <TripContext.Provider value={{ trips, addTrip, calculateDaysLeft }}>
      {children}
    </TripContext.Provider>
  );
};
