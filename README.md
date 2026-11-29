# Together We Go - Group Trip Planner 🌍✈️

A comprehensive, collaborative group travel application built with React Native and Expo for the **FBLA Coding & Programming** competition.

---

## 🌟 Key Features

### 1. 🛫 Dynamic Trip Overview & Itineraries
* **Warm Luxury Aesthetic:** Deep espresso (`#2D1810`), terracotta (`#9A3412`), and warm cream palette.
* **Live Trip Countdown:** Dynamic countdown calculated relative to reference departure dates.
* **Quick Actions Hub:** One-tap navigation to Itineraries, Group Chat, Travel Documents, and Packing Checklists.
* **Group Budget Tracker:** Visual progress meter tracking pooled expenses across flights, lodging, activities, and dining.
* **Local Pulse:** Destination quick-facts including local time zone, currency exchange rate, electrical plug types, and helpful phrases.

### 2. 🗓️ Comprehensive Trip Details
* **Timeline Journey:** Horizontal connected milestone stepper tracking flights, express trains, ryokan check-ins, and excursions.
* **Weekly Weather Forecast:** 7-day forecast strip showing high/low temperatures, weather icons, conditions, and precipitation probabilities.
* **Activities & Excursions:** Numbered activity schedule with category badges (Sightseeing, Culture, Nature) and priority status.
* **Dining Highlights:** Curated culinary hotspots with meal tags, pricing per person, and reservation confirmations.
* **Interactive Packing Checklist:** Fully checkable packing list categorized by Documents, Apparel, Gear, and Electronics.
* **Lodging & Accommodation:** Hotel/Ryokan check-in/out times, room suite details, full addresses, and booking confirmation IDs.
* **Local & Travel Essentials:** Apple Wallet IC transit card tips, cash culture guides, temple etiquette, and local emergency contacts.

### 3. 👥 Team & Responsibilities Management
* **Traveler Roster:** Complete list of all participants on the trip with assigned roles (Logistics Lead, Ryokan Host, Dining Coordinator).
* **Duties & Bookings Inspector:** Tap any person to inspect all transport, bookings, and gear registered under their name with live status badges.
* **1-on-1 Direct Messaging:** Private direct chat with individual members featuring context-aware automated persona replies and realistic typing indicators.
* **Group Chat:** Unified team chat for real-time group coordination.

### 4. 👤 Account & Profile Management
* **Full Profile Customization:** Name, `@username`, password with interactive visibility toggle, age, and gender selection.
* **Essential Travel Info:** Phone number, passport details, departure home airport, emergency contacts, and dietary restrictions/allergies.
* **Quick Navigation Menu:** Accessible via the 3-line hamburger menu with shortcuts to Payment Methods, Travel Documents, App Settings, and Log Out.

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [Expo CLI](https://docs.expo.dev/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/group-trip-planner.git
   cd group-trip-planner
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Launch on your device or browser:**
   * Press `w` to open in Google Chrome / Web Browser (`http://localhost:8081`).
   * Scan the QR code using the **Expo Go** app on iOS or Android.

---

## 🛠️ Tech Stack & Architecture

* **Framework:** [React Native](https://reactnative.dev/) (v0.86) & [Expo](https://expo.dev/) (SDK 57)
* **Navigation:** React Navigation (Native Stack & Bottom Tabs)
* **State Management:** React Context API (`TripContext`)
* **Vector Icons:** `@expo/vector-icons` (Ionicons)
* **Media & Video:** `expo-av`
