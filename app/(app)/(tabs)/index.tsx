import {
  View,
  Text,
  ScrollView,
  Platform,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import CountryPicker from "../../../components/CountryPicker";
import CityPicker from "../../../components/CityPicker";
import { useRouter } from "expo-router"; // Đảm bảo mầy đã import router

interface CountryData {
  code: string;
  name: string;
  flag: string;
}

interface CityData {
  name: string;
  stateCode: string;
  countryCode: string;
  isCountry?: boolean;
  latitude?: number;
  longitude?: number;
}

const Index = () => {
  const router = useRouter();
  const [selectedCountry, setSelectedContry] = useState<CountryData | null>(
    null,
  );
  const [selectedCity, setSelectCity] = useState<CityData | null>(null);

  const [weatherData, setWeatherData] = useState<any>(null);
  const [showWeatherModal, setShowWeatherModal] = useState(false);
  const handleSelectCountry = (country: CountryData) => {
    setSelectedContry(country);
    setSelectCity(null);
  };

  const handeleSelectCity = (city: CityData) => {
    console.log("City selected in index:", city);
    setSelectCity(city);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingBottom: 30 }}>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>Weather App</Text>
            <Text style={styles.subHeaderText}>
              Search and select location to get weather information
            </Text>
          </View>

          {/* Location Selection Card */}
          <View style={styles.selectionCard}>
            {/* Country Selection */}
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.inputLabel}>Select Country</Text>
              <CountryPicker
                selectCountry={selectedCountry}
                onSelectCountry={handleSelectCountry}
              />
            </View>

            {/* City Selection */}
            <View style={{ marginBottom: 10 }}>
              <Text style={styles.inputLabel}>
                Select City {selectedCountry && `in ${selectedCountry.name}`}
              </Text>
              <CityPicker
                selectedCity={selectedCity}
                onSelectedCity={handeleSelectCity}
                countryCode={selectedCountry?.code || ""}
                placeholder="Choose a city..."
                autoSelect=""
              />
            </View>

            {/* Selected Location Display */}
            {selectedCity && selectedCountry && (
              <View style={styles.cardContainer}>
                <Text style={styles.label}>Selected Location:</Text>
                <View style={styles.row}>
                  <Text style={styles.flagText}>{selectedCountry.flag}</Text>
                  <View style={styles.infoContainer}>
                    <Text style={styles.cityName}>{selectedCity.name}</Text>
                    <Text style={styles.countryName}>
                      {selectedCountry.name} ({selectedCountry.code})
                    </Text>

                    {selectedCity.stateCode && (
                      <Text style={styles.subText}>
                        State:{" "}
                        <Text style={{ fontWeight: "500" }}>
                          {selectedCity.stateCode}
                        </Text>
                      </Text>
                    )}

                    {selectedCity.latitude && selectedCity.longitude && (
                      <View style={styles.coordBadge}>
                        <Text style={styles.coordText}>
                          📍 {selectedCity.latitude.toFixed(4)},{" "}
                          {selectedCity.longitude.toFixed(4)}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* Get Weather Button */}
          <TouchableOpacity
            style={[
              styles.button,
              (!selectedCountry || !selectedCity) && styles.buttonDisabled,
            ]}
            onPress={() => {
              if (selectedCity) {
                const cityData = JSON.stringify(selectedCity);
                router.push(`/weather?id=${encodeURIComponent(cityData)}`);
              }
            }}
            disabled={!selectedCountry || !selectedCity}
          >
            <Text style={styles.buttonText}>Get Weather</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb", // gray-50
  },
  headerContainer: {
    marginTop: 40,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 30,
    textAlign: "center",
    color: "#1f2937",
  },
  subHeaderText: {
    textAlign: "center",
    color: "#4b5563",
    fontSize: 16,
    marginTop: 8,
  },
  selectionCard: {
    backgroundColor: "white",
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 8,
  },
  // Các style tao đã viết cho mầy lúc nãy
  cardContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  label: {
    color: "#374151",
    fontWeight: "500",
    marginBottom: 8,
    fontSize: 12,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  flagText: {
    fontSize: 30,
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  cityName: {
    color: "#111827",
    fontWeight: "bold",
    fontSize: 20,
  },
  countryName: {
    color: "#4b5563",
    fontSize: 16,
  },
  subText: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 4,
  },
  coordBadge: {
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  coordText: {
    color: "#6b7280",
    fontSize: 12,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  button: {
    backgroundColor: "#3b82f6", // blue-500
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#d1d5db", // gray-300
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
