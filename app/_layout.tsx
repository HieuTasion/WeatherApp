import { StyleSheet, Text, View } from "react-native";
import React from "react";
import "../global.css";
import { Slot } from "expo-router";
import { ClerkProvider } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'



const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

const _layout = () => {
  return (
     <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>
  );
};

export default _layout;

const styles = StyleSheet.create({});
