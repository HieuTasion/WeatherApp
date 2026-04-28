import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import React, { use, useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { json } from "node:stream/consumers";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

interface WeatherData {
  current: {
   
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    pressure_msl: number;
    cloud_cover: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
     time:string[],
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    sunrise: string[];
    sunset: string[];
    weather_code: number[];
  };
}

const getWeatherIcon = (code: number) => {
  if (code === 0) return "☀️";
  if (code >= 1 && code <= 3) return "🌤️";
  if (code >= 45 && code <= 48) return "🌫️";
  if (code >= 51 && code <= 55) return "🌧️";
  if (code >= 56 && code <= 57) return "🌨️";
  if (code >= 61 && code <= 65) return "🌧️";
  if (code >= 66 && code <= 67) return "🌨️";
  if (code >= 71 && code <= 75) return "❄️";
  if (code >= 77 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌧️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95 && code <= 95) return "⛈️";
  if (code >= 96 && code <= 99) return "⛈️";

  return "🌤️";
};

const weather = () => {
  const parmas = useLocalSearchParams();
  const router = useRouter();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [cityData, setCityData] = useState<any>(null);

  useEffect(() => {
    try {
      if (parmas.id) {
        const decoide = decodeURIComponent(parmas.id as string);
        const parasedCityData = JSON.parse(decoide);

        setCityData(parasedCityData);
        fetchWeatherData(parasedCityData);
      }
    } catch (error) {
      console.error("Lỗi Khi paring city", error);
      Alert.alert("Error", "Chưa chọn 1 city");
      router.back();
    }
  }, [parmas.id]);

  const fetchWeatherData = async (city: any) => {
    if (!city.latitude || !city.longitude) {
      Alert.alert("Error", "Location coordinates not available");
      setIsLoading(false); // phần set loading sai
      return;
    }
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&daily=weather_code,temperature_2m_min,temperature_2m_max,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,shortwave_radiation_sum,et0_fao_evapotranspiration,uv_index_max,daylight_duration,sunshine_duration,uv_index_clear_sky_max,rain_sum,showers_sum,precipitation_sum,snowfall_sum,precipitation_hours,precipitation_probability_max&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure&timezone=auto`;

      const respone = await fetch(url);

      const data = await respone.json();

      if (respone.ok) {
        setWeatherData(data);
      } else {
        Alert.alert("error", "Failed to fecth weather data");
      }
    } catch (error) {
      console.error("Weather Api is Error", error);
      Alert.alert("error", "Failed to fecth weather data");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView>
        <View style={styles.container}>
          <ActivityIndicator style={styles.centeredContent} />
          <Text style={styles.loadingText}>Loanding weather data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!weatherData || !cityData) {
    return (
      <SafeAreaView>
        <View style={styles.container}>
          <Text style={[styles.centeredContent, { paddingHorizontal: 16 }]}>
            Unable to load weather data
          </Text>
        </View>
        <TouchableHighlight
          onPress={() => router.back()}
          activeOpacity={0.7}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableHighlight>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
     {/* Header */}
    <View style={styles.header}>
      <TouchableHighlight onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={20} color="#374151" />
      </TouchableHighlight>
      <Text style={styles.headerTitle}>Weather</Text>
      <View style={{ width: 40 }} />
    </View>

    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.scrollContent}>

        {/* Main */}
        <View style={styles.mainWeatherSection}>
          <Text style={styles.cityName}>{cityData.name}</Text>

          <Text style={styles.mainTemp}>
            {Math.round(weatherData.current.temperature_2m)}°
          </Text>

          <Text style={styles.weatherIconLarge}>
            {getWeatherIcon(weatherData.current.weather_code)}
          </Text>

          <Text style={styles.feelsLikeText}>
            Feels like {Math.round(weatherData.current.apparent_temperature)}°
          </Text>
        </View>

        {/* Blue Card */}
        <View style={styles.blueCard}>
          <View style={styles.blueCardRow}>

            <View style={styles.blueCardItem}>
              <MaterialCommunityIcons name="water-percent" size={26} color="#1e3a8a" />
              <Text style={styles.blueCardLabel}>Humidity</Text>
              <Text style={styles.blueCardValue}>
                {weatherData.current.relative_humidity_2m}%
              </Text>
            </View>

            <View style={[styles.blueCardItem, styles.borderSide]}>
              <MaterialCommunityIcons name="weather-windy" size={26} color="#1e3a8a" />
              <Text style={styles.blueCardLabel}>Wind Speed</Text>
              <Text style={styles.blueCardValue}>
                {weatherData.current.wind_speed_10m} km/h
              </Text>
            </View>

            <View style={styles.blueCardItem}>
              <MaterialCommunityIcons name="gauge" size={26} color="#1e3a8a" />
              <Text style={styles.blueCardLabel}>Pressure</Text>
              <Text style={styles.blueCardValue}>
                {weatherData.current.pressure_msl}
              </Text>
            </View>

          </View>
        </View>

        {/* Today */}
        <View style={styles.whiteCard}>
          <Text style={styles.cardTitle}>Today's Details</Text>

          <View style={styles.detailRow}>
            <Text>Temp Range</Text>
            <Text>
              {Math.round(weatherData.daily.temperature_2m_max[0])}° /{" "}
              {Math.round(weatherData.daily.temperature_2m_min[0])}°
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text>Precipitation</Text>
            <Text>{weatherData.daily.precipitation_sum[0]} mm</Text>
          </View>

          <View style={styles.detailRow}>
            <Text>Sunrise</Text>
            <Text>{weatherData.daily.sunrise[0].split("T")[1]}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text>Sunset</Text>
            <Text>{weatherData.daily.sunset[0].split("T")[1]}</Text>
          </View>
        </View>

        {/* Forecast */}
        <View style={styles.whiteCard}>
          <Text style={styles.cardTitle}>7-Day Forecast</Text>

          {weatherData.daily.time.map((date, index) => (
            <View
              key={index}
              style={[
                styles.forecastRow,
                index === 6 && { borderBottomWidth: 0 },
              ]}
            >
              <Text style={{ color: "#4B5563", width: 80 }}>
                {index === 0
                  ? "Today"
                  : index === 1
                  ? "Tomorrow"
                  : date.split("-").slice(1).reverse().join("/")}
              </Text>

              <Text style={{ fontSize: 24 }}>
                {getWeatherIcon(weatherData.daily.weather_code[index])}
              </Text>

              <Text style={{ fontWeight: "700" }}>
                {Math.round(weatherData.daily.temperature_2m_max[index])}°
              </Text>
            </View>
          ))}

        </View>

      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

export default weather;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  centeredContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#4B5563",
    marginTop: 16,
    fontSize: 18,
  },
  text: {
    color: "#4B5563",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#3B82F6",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    // Shadow cho iOS & Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  mainWeatherSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  cityName: {
    fontSize: 30,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  mainTemp: {
    fontSize: 70,
    fontWeight: "700",
    color: "#1F2937",
    marginVertical: 4,
  },
  weatherIconLarge: {
    fontSize: 50,
    color: "#1F2937",
    marginBottom: 4,
  },
  feelsLikeText: {
    fontSize: 16,
    color: "#4B5563",
  },
  blueCard: {
    backgroundColor: "#93C5FD",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  blueCardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  blueCardItem: {
    alignItems: "center",
    flex: 1,
  },
  borderSide: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#60A5FA",
  },
  blueCardLabel: {
    color: "#1E3A8A",
    marginTop: 8,
  },
  blueCardValue: {
    color: "#1E3A8A",
    fontWeight: "700",
    fontSize: 18,
  },
  whiteCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  forecastRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
});
