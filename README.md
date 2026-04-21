# 📱 React Native Stock App

A production-style **React Native mobile application (Android + iOS)** built using **TypeScript**, **Redux Toolkit**, and **React Navigation**.
The app fetches real-time stock/crypto market data from a public API and demonstrates scalable architecture, state management, and performance optimization.

---

## 🚀 Features

### 📌 Core Functionality

* ✅ Multi-screen app with proper navigation
* ✅ Fetches large dataset from public API
* ✅ Search functionality (real-time filtering)
* ✅ Pagination-like behavior (Top list + full list screen)
* ✅ Redux state management
* ✅ Persistent storage (data restored after restart)
* ✅ Handles loading & lifecycle states

---

## 📱 Screens

### 1. Login Screen

* Collects user name & surname
* Stores data in Redux

### 2. Home Screen

* Greets user using Redux state
* Fetches stock data from API
* Displays:

  * 🔍 Search bar with suggestions
  * 📊 Top 10 stock list
* Navigation:

  * ➡️ Card Screen (details)
  * ➡️ All Stock List

### 3. Card Screen

* Displays detailed information of selected stock

### 4. AllStockList Screen

* Displays full dataset using `FlatList`

---

## 🌐 API Integration

Data is fetched from:

```
https://api4.binance.com/api/v3/ticker/24hr
```

### Data Includes:

* Symbol
* Price Change
* Price Change %
* High / Low Price
* Weighted Average Price

---

## 🧠 State Management (Redux)

Implemented using **Redux Toolkit**:

### User Slice

* Stores:

  * `name`
  * `surname`
  * `isLogin`

### Actions:

* `addName`
* `addSurname`
* `isLogin`

---

## 💾 Local Storage (Persistence)

Using:

* `redux-persist`
* `@react-native-async-storage/async-storage`

### Benefits:

* Restores user data after app restart
* Maintains login state

---

## 🔍 Search Functionality

* Real-time filtering using `TextInput`
* Matches stock symbols dynamically
* Displays suggestion dropdown
* Optimized using:

  * `startsWith`
  * limited results (top 50)

---

## 📜 List Rendering

* Built using `FlatList`
* Optimized for performance
* Reusable component: `PrintList`

### Features:

* Efficient rendering
* Navigation per item
* Clean UI using core components only

---

## 🔄 Navigation

Implemented using **React Navigation (Native Stack)**

### Flow:

```
Login → Home → Card
              → AllStockList
```

---

## ⚙️ Tech Stack

* React Native CLI
* TypeScript
* Redux Toolkit
* Redux Persist
* React Navigation
* AsyncStorage

---

## 📦 Project Structure

```
src/
 ├── Component/
 │    └── PrintList.tsx
 ├── Screen/
 │    ├── Home.tsx
 │    ├── Login.tsx
 │    ├── Card.tsx
 │    └── AllStockList.tsx
 ├── Navigation/
 │    └── StackNavigation.tsx
 ├── Redux/
 │    ├── Store.ts
 │    └── Reducer/
 │         └── UserSlice.ts
```

---

## ⚡ Performance Considerations

* FlatList for large data rendering
* Limited initial rendering (Top 10)
* Lazy navigation to full list
* Minimal re-renders using hooks
* Async API handling with loading state

---

## 🔁 App Lifecycle Handling

* API call on mount (`useEffect`)
* Loading indicator during fetch
* Persisted Redux state ensures:

  * App restart recovery
  * Background → foreground consistency

---

## 🛠️ Installation & Setup

```bash
# Install dependencies
npm install

# Run Android
npx react-native run-android

# Run iOS
npx react-native run-ios
```

---

## 🎯 Key Highlights

* Clean architecture
* Reusable components
* Production-ready patterns
* No third-party UI libraries
* Fully scalable structure

---

## 📌 Future Improvements

* Infinite scrolling instead of slicing
* Better error handling & retry logic
* Unit testing
* Dark mode support
* API caching

---

## 👨‍💻 Author

Developed as part of a technical assessment to demonstrate:

* App architecture
* State management
* Performance optimization
* Production-ready coding practices

---
