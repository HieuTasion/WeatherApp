import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  View,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import { City, Country } from "country-state-city";
import { SafeAreaView } from "react-native-safe-area-context";

interface CityData {
  name: string;
  stateCode: string;
  countryCode: string;
  isCountry?: boolean;
  latitude?: number;
  longitude?: number;
}
// định nghĩa 1 khung vật lý
interface CityPickerProps {
  selectedCity: CityData | null;
  onSelectedCity: (city: CityData) => void; // cập nhật lại thành phố
  countryCode: string;
  placeholder: string;
  autoSelect: string;
}

const CityPicker = ({
  selectedCity,
  onSelectedCity,
  countryCode,
}: CityPickerProps) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSreachQuery] = useState("");

  // Reset modal and search when country changes
  useEffect(() => {
    setModalVisible(false);
    setSreachQuery("");
  }, [countryCode]);

  const getAllCities = (): CityData[] => {
    if (!countryCode) return [];

    const cities =
      City.getCitiesOfCountry(countryCode)?.map((city) => ({
        name: city.name,
        stateCode: city.stateCode,
        countryCode: city.countryCode,
        isCountry: false,
        latitude: city.latitude ? parseFloat(city.latitude) : undefined,
        longitude: city.longitude ? parseFloat(city.longitude) : undefined,
      })) || [];

    // kiểm tra đất nước ko có thành phố
    if (cities.length == 0) {
      const SmallCity = Country.getCountryByCode(countryCode);
      console.log("City1", SmallCity);

      return [
        {
          name: SmallCity?.name || "",
          stateCode: countryCode,
          countryCode: countryCode,
          isCountry: true,
          latitude: SmallCity?.latitude
            ? parseFloat(SmallCity.latitude)
            : undefined,
          longitude: SmallCity?.longitude
            ? parseFloat(SmallCity.longitude)
            : undefined,
        },
      ];
    }

    return cities;
  };

  const cities: CityData[] = useMemo(() => {
    return getAllCities();
  }, [countryCode]);

  const filterCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return cities;
    }

    return cities.filter((city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, cities]);

  // khi chọn đc thành phố thì tắt modal và xoá chuỗi tìm
  const handSelectCity = (city: CityData) => {
    console.log("City selected:", city.name);
    onSelectedCity(city);
    setSreachQuery("");
    setModalVisible(false);
  };

  const renderCityItem = ({ item }: { item: CityData }) => (
    <TouchableHighlight
      onPress={() => handSelectCity(item)}
      activeOpacity={0.6}
      underlayColor="#e5e7eb"
    >
      <View style={styles.container}>
        <View style={styles.avatarContaier}>
          <Text style={styles.avatarText}>
            {item.name.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.itemName}>{item.name}</Text>
        </View>
      </View>
    </TouchableHighlight>
  );

  // nếu ko cs code country thì ẩn nút chọn thành phố
  if (!countryCode) {
    return (
      <TouchableHighlight disabled={true} style={styles.disabledButton}>
        <View>
          <Text style={styles.placeholderText}>
            Please select first country ?
          </Text>
          <Text style={[styles.placeholderText, styles.iconText]}>▼</Text>
        </View>
      </TouchableHighlight>
    );
  }

  return (
    <View>
      <TouchableHighlight
        onPress={() => {
          setModalVisible(true);
        }}
        activeOpacity={0.8}
      >
        <View style={styles.leftContent}>
          {selectedCity ? (
            <>
              <View style={styles.cityBadge}>
                <View>
                  <Text style={styles.cityBadgeText}>
                    {" "}
                    {selectedCity.name.toUpperCase()}{" "}
                  </Text>
                </View>
              </View>

              <Text style={styles.selectedCityName}> {selectedCity.name} </Text>
            </>
          ) : (
            <Text style={styles.placeholderText2}>Select City ?</Text>
          )}
          <Text style={styles.dropdownIcon}>▼</Text>
        </View>
      </TouchableHighlight>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          setSreachQuery("");
        }}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select City</Text>
            <TouchableHighlight
              onPress={() => {
                setModalVisible(false);
                setSreachQuery("");
              }}
              activeOpacity={0.7}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableHighlight>
          </View>

          {/* sereachInput */}
          <View style={styles.searchContainer}>
            <TextInput
              value={searchQuery}
              onChangeText={setSreachQuery}
              autoFocus={true}
              placeholder="Search cities by name ?"
              style={styles.searchInput}
              placeholderTextColor="#9ca3af"
            />

            <Text style={styles.tipText}>Tip: type city name to select</Text>
          </View>

          {/* cities list */}
          <View style={{ flex: 1 }}>
            <FlatList
              style={{ flex: 1 }}
              data={filterCities}
              renderItem={renderCityItem}
              keyExtractor={(item) => `${item.name}-${item.stateCode}`}
              showsVerticalScrollIndicator={false}
              scrollEnabled={true}
              nestedScrollEnabled={true}
              ListEmptyComponent={
                <Text
                  style={{
                    textAlign: "center",
                    marginTop: 20,
                    color: "#9ca3af",
                  }}
                >
                  No cities found
                </Text>
              }
            />
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default CityPicker;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
    backgroundColor: "#ffffff",
  },
  avatarContaier: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    backgroundColor: "#dbeafe",
  },
  avatarText: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#16a34a",
  },
  contentContainer: {
    flex: 1,
  },
  itemName: {
    color: "#1f2937",
    fontWeight: "500",
    fontSize: 16,
  },
  disabledButton: {
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    opacity: 0.5,
  },
  placeholderText: {
    color: "#9ca3af",
  },
  iconText: {
    fontSize: 18,
  },
  selectorContainer: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  cityBadge: {
    width: 32,
    height: 32,
    backgroundColor: "#dbeafe",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cityBadgeText: {
    color: "#2563eb",
    fontWeight: "bold",
    fontSize: 14,
  },
  selectedCityName: {
    color: "#1f2937",
    fontWeight: "500",
  },
  placeholderText2: {
    color: "#9ca3af",
  },
  dropdownIcon: {
    color: "#9ca3af",
    fontSize: 18,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },
  cancelButton: {
    padding: 8,
  },
  cancelText: {
    color: "#2563eb",
    fontWeight: "600",
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  searchInput: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: "#1f2937",
    fontSize: 16,
    width: "100%",
  },
  tipText: {
    color: "#6b7280",
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
  },
});
