// ============================================================
// App.js — Main component for the Counter App
// This component displays the counter and handles all user interactions
// Built with React Native + Expo
// ============================================================

// React is needed to use JSX (the HTML-like syntax inside JS)
// useState is a React Hook that lets us store and update values on screen
import React, { useState } from 'react';

// These are the core React Native building blocks:
// - View      → like a <div> in HTML, used for layout containers
// - Text      → like a <p> or <span>, used to display text
// - StyleSheet → lets us write CSS-like styles for our components
// - TouchableOpacity → a pressable container that fades slightly when tapped
// - StatusBar → controls the top bar appearance (time, battery, etc.)
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// ============================================================
// The main App component — this is what gets displayed on screen
// ============================================================
export default function App() {

  // useState stores the current counter value.
  // - `count`    → the current number (starts at 0)
  // - `setCount` → the function we call to update it
  // Whenever setCount() is called, React re-renders the screen automatically!
  const [count, setCount] = useState(0);

  // ── Event Handlers ──────────────────────────────────────────

  // Adds 1 to the counter every time the + button is pressed
  const increment = () => setCount(count + 1);

  // Subtracts 1 from the counter, but STOPS at 0 (no negative numbers)
  // The Math.max trick returns whichever is bigger: (count - 1) or 0
  const decrement = () => setCount(Math.max(count - 1, 0));

  // Resets the counter back to 0
  const reset = () => setCount(0);

  // ── Milestone & floor message logic ─────────────────────────

  // Returns a special message string based on the current count value
  // This is called a "helper function" — it just computes a value
  const getMilestoneMessage = () => {
    if (count === 0)  return "Let's start counting! 🚀";
    if (count === 10) return "🎉 You reached 10!";
    if (count === 25) return "🔥 On fire! 25 reached!";
    if (count === 50) return "💯 Halfway to 100!";
    if (count === 100) return "🏆 100! You're a legend!";
    return ''; // No special message for other numbers
  };

  // ── JSX — what actually appears on screen ───────────────────
  // JSX looks like HTML but it's actually JavaScript under the hood.
  // Each tag maps to a React Native component.
  return (
    // The outermost View acts as the full-screen background container
    <View style={styles.container}>

      {/* StatusBar: controls the phone's top bar color */}
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* ── Title Section ── */}
      <Text style={styles.title}>Counter App</Text>
      <Text style={styles.subtitle}>Tap the buttons to interact</Text>

      {/* ── Counter Display Card ── */}
      {/* This View is the white card in the center of the screen */}
      <View style={styles.card}>

        {/* The big number showing the current count */}
        {/* We apply a different color style when count is 0 */}
        <Text style={[styles.countText, count === 0 && styles.countZero]}>
          {count}
        </Text>

        {/* Milestone message — only shows when getMilestoneMessage() returns text */}
        {/* The && trick means: "only render this if the string is not empty" */}
        {getMilestoneMessage() !== '' && (
          <Text style={styles.milestoneText}>{getMilestoneMessage()}</Text>
        )}

      </View>

      {/* ── Buttons Row ── */}
      {/* All three buttons sit inside a horizontal row View */}
      <View style={styles.buttonsRow}>

        {/* DECREMENT button — subtracts 1 */}
        {/* TouchableOpacity makes anything pressable with a nice fade effect */}
        {/* The `onPress` prop is the event handler — called when user taps it */}
        <TouchableOpacity
          style={[styles.button, styles.buttonDecrement]}
          onPress={decrement}
          // `disabled` makes the button unresponsive when count is already 0
          disabled={count === 0}
          // When disabled, we lower the visual opacity so it looks "greyed out"
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>−</Text>
        </TouchableOpacity>

        {/* RESET button — goes back to 0 */}
        <TouchableOpacity
          style={[styles.button, styles.buttonReset]}
          onPress={reset}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>↺</Text>
        </TouchableOpacity>

        {/* INCREMENT button — adds 1 */}
        <TouchableOpacity
          style={[styles.button, styles.buttonIncrement]}
          onPress={increment}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

      </View>

      {/* ── Labels under buttons ── */}
      <View style={styles.labelsRow}>
        <Text style={[styles.labelText, count === 0 && styles.labelDisabled]}>Decrement</Text>
        <Text style={styles.labelText}>Reset</Text>
        <Text style={styles.labelText}>Increment</Text>
      </View>

      {/* ── Footer note ── */}
      <Text style={styles.footer}>Counter stops at 0 — no negatives!</Text>

    </View>
  );
}

// ============================================================
// StyleSheet — All the visual styling lives here
// StyleSheet.create() is React Native's version of CSS.
// Sizes are in "density-independent pixels" (dp), not px.
// ============================================================
const styles = StyleSheet.create({

  // Full-screen background container
  container: {
    flex: 1,                      // Takes up the entire screen
    backgroundColor: '#1a1a2e',   // Dark navy background
    alignItems: 'center',         // Centers children horizontally
    justifyContent: 'center',     // Centers children vertically
    paddingHorizontal: 24,
  },

  // App title at the top
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#e94560',             // Bright red/pink accent
    marginBottom: 6,
    letterSpacing: 2,
  },

  // Smaller subtitle below the title
  subtitle: {
    fontSize: 14,
    color: '#a0a0b0',
    marginBottom: 40,
    letterSpacing: 1,
  },

  // The white card that contains the count number
  card: {
    backgroundColor: '#16213e',   // Slightly lighter navy
    borderRadius: 24,
    paddingVertical: 48,
    paddingHorizontal: 60,
    marginBottom: 48,
    alignItems: 'center',
    // Shadow on iOS
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    // Shadow on Android
    elevation: 10,
    minWidth: 200,
  },

  // The large count number inside the card
  countText: {
    fontSize: 96,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  // Special style applied when count === 0 (dimmer color)
  countZero: {
    color: '#a0a0b0',
  },

  // The milestone message text (e.g. "You reached 10!")
  milestoneText: {
    marginTop: 12,
    fontSize: 16,
    color: '#e94560',
    fontWeight: '600',
    textAlign: 'center',
  },

  // Row that holds all three buttons side by side
  buttonsRow: {
    flexDirection: 'row',         // Makes children line up horizontally
    gap: 16,                      // Space between buttons
    marginBottom: 12,
  },

  // Base style shared by all three buttons
  button: {
    width: 72,
    height: 72,
    borderRadius: 36,             // Makes it a perfect circle
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },

  // Individual color overrides for each button
  buttonDecrement: {
    backgroundColor: '#e94560',   // Red
  },
  buttonReset: {
    backgroundColor: '#0f3460',   // Dark blue
    borderWidth: 2,
    borderColor: '#e94560',
  },
  buttonIncrement: {
    backgroundColor: '#4caf50',   // Green
  },

  // The +, −, ↺ symbol inside each button
  buttonText: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: 'bold',
    lineHeight: 36,
  },

  // Row for the small text labels under each button
  labelsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 40,
  },

  // Each label text under a button
  labelText: {
    width: 72,
    textAlign: 'center',
    fontSize: 11,
    color: '#a0a0b0',
    letterSpacing: 0.5,
  },

  // Greyed-out label style for disabled decrement
  labelDisabled: {
    color: '#555570',
  },

  // Small note at the bottom of the screen
  footer: {
    position: 'absolute',
    bottom: 36,
    fontSize: 12,
    color: '#555570',
    letterSpacing: 0.5,
  },

});