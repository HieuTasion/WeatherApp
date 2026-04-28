import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import React from "react";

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
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    sunrise: string[];
    sunset: string[];
    weather_code: number[];
  };
}

interface WeatherModalProps {
  visible: boolean;
  onClose: () => void;
  weatherData: WeatherData | null;
  cityName: string;
  countryName: string;
}

const { width } = Dimensions.get("window");

const getWeatherIcon = (code: number, isDay: number = 1) => {
  if (isDay === 0) return "🌙";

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

const WeatherModal = ({
  visible,
  onClose,
  weatherData,
  cityName,
  countryName,
}: WeatherModalProps) => {
  if (!weatherData) return null;

  const current = weatherData.current;
  const daily = weatherData.daily;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.all}>
        <TouchableHighlight activeOpacity={0.7} onPress={onClose} />
        <View style={styles.container}>
          <View style={styles.dragIndicatorContainer}>
            <View style={styles.dragIndicator} />
          </View>

          <View style={styles.contentPadding}>
            <View style={styles.headerContainer}>
              <Text style={styles.cityName}>{cityName}</Text>

              <Text style={styles.countryName}> {countryName} </Text>
            </View>

            <View style={styles.weatherCard}>
              <Text style={styles.temperatureText}>
                {Math.round(current.temperature_2m)}
              </Text>
              <Text style={styles.weatherIcon}>
                {getWeatherIcon(current.weather_code, current.is_day)}
              </Text>
            </View>

            <TouchableHighlight
              onPress={onClose}
              activeOpacity={0.7}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default WeatherModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "50%",
  },

  dragIndicatorContainer: {
    alignItems: "center",
    paddingVertical: 12,
  },

  dragIndicator: {
    width: 48,
    height: 4,
    backgroundColor: "#D1D5DB",
    borderRadius: 999,
  },

  contentPadding: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },

  headerContainer: {
    alignItems: "center",
    marginBottom: 24,
  },

  cityName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 4,
  },

  countryName: {
    color: "#4B5563",
    fontSize: 16,
  },

  weatherCard: {
    backgroundColor: "#3B82F6",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
  },

  temperatureText: {
    color: "#ffffff",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
  },

  weatherIcon: {
    color: "#ffffff",
    textAlign: "center",
    marginTop: 8,
    fontSize: 30,
  },
  all: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  closeButton: {
    backgroundColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
  },

  closeButtonText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 16,
  },
});
