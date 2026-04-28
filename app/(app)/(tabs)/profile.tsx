import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useAuth, useUser } from "@clerk/expo";
import { SafeAreaView } from "react-native-safe-area-context";
import Entypo from "@expo/vector-icons/Entypo";
import { Ionicons } from "@expo/vector-icons";

const Profile = () => {
  const { signOut } = useAuth();
  const { user } = useUser();

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Do you want to sign out", [
      { text: "cancel", style: "cancel" },
      {
        text: "Sign out",
        style: "destructive",
        onPress: () => signOut(),
      },
    ]);
  };

  const getUserAvater = () => {
    return user?.imageUrl || "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-High-Quality-Image.png";
  };

  const getUserName = () => {
    if (user?.fullName) return user.fullName;
    if (user?.firstName && user?.lastName) return `${user.firstName} ${user.lastName}`;
    return "User";
  };

  const getUserEmail = () => {
    return user?.primaryEmailAddress?.emailAddress || "No email";
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            <Text style={styles.headerSubtitle}>Manage your account settings</Text>
          </View>

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarSection}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{ uri: getUserAvater() }}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <TouchableOpacity 
                  style={styles.cameraButton}
                  onPress={() => Alert.alert("Change Avatar", "Feature coming soon!")}
                >
                  <Ionicons name="camera" size={16} color="white" />
                </TouchableOpacity>
              </View>

              <Text style={styles.userName}>{getUserName()}</Text>
              <Text style={styles.userEmail}>{getUserEmail()}</Text>
            </View>

            {/* User stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, {color: '#3B82F6'}]}>0</Text>
                <Text style={styles.statLabel}>Saved</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, {color: '#10B981'}]}>0</Text>
                <Text style={styles.statLabel}>Favorites</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, {color: '#8B5CF6'}]}>0</Text>
                <Text style={styles.statLabel}>Days</Text>
              </View>
            </View>
          </View>

          {/* Settings Section */}
          <View style={styles.settingsBox}>
             <View style={styles.settingsHeader}>
                <Text style={styles.settingsHeaderText}>Settings</Text>
             </View>

            <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
              <View style={[styles.iconWrapper, { backgroundColor: '#DBEAFE' }]}>
                <Ionicons name="person-outline" size={20} color="#3B82F6" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>Edit Profile</Text>
                <Text style={styles.settingDescription}>Update your personal information</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
              <View style={[styles.iconWrapper, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons name="notifications-outline" size={20} color="#10B981" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>Notifications</Text>
                <Text style={styles.settingDescription}>Manage preferences</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={handleSignOut} 
              style={[styles.settingItem, { borderBottomWidth: 0 }]}
            >
              <View style={[styles.iconWrapper, { backgroundColor: '#FEE2E2' }]}>
                <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingTitle, { color: '#EF4444' }]}>Sign Out</Text>
                <Text style={styles.settingDescription}>Logout from your account</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>Weather App v1.0.0</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  
  content: { paddingHorizontal: 20, paddingVertical: 10 },
  header: { alignItems: 'center', marginBottom: 25 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#111827' },
  headerSubtitle: { color: '#6B7280' },
  profileCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, marginBottom: 20 },
  avatarSection: { alignItems: 'center', marginBottom: 20 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  cameraButton: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#3B82F6', padding: 8, borderRadius: 20 },
  userName: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  userEmail: { color: '#6B7280' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 20 },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 20, fontWeight: 'bold' },
  statLabel: { fontSize: 12, color: '#6B7280' },
  settingsBox: { backgroundColor: 'white', borderRadius: 20, overflow: 'hidden' },
  settingsHeader: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  settingsHeaderText: { fontWeight: 'bold', fontSize: 16 },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  iconWrapper: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  settingTextContainer: { flex: 1 },
  settingTitle: { fontWeight: '600', color: '#374151' },
  settingDescription: { fontSize: 12, color: '#9CA3AF' },
  versionContainer: { alignItems: 'center', marginTop: 30 },
  versionText: { color: '#9CA3AF', fontSize: 12 }
});

export default Profile;