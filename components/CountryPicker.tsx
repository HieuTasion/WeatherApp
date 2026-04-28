import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useMemo, useState } from "react";
import { Country } from "country-state-city";
import { SafeAreaView } from "react-native-safe-area-context";

interface CountryData {
  code: string;
  name: string;
  flag: string;
}

interface CountryPickerProps {
  selectCountry: CountryData | null;
  onSelectCountry: (country: CountryData) => void;
}

const flagEmojis: { [key: string]: string } = {
  AF: "🇦🇫",
  AL: "🇦🇱",
  DZ: "🇩🇿",
  AS: "🇦🇸",
  AD: "🇦🇩",
  AO: "🇦🇴",
  AI: "🇦🇮",
  AQ: "🇦🇶",
  AG: "🇦🇬",
  AR: "🇦🇷",
  AM: "🇦🇲",
  AW: "🇦🇼",
  AU: "🇦🇺",
  AT: "🇦🇹",
  AZ: "🇦🇿",
  BS: "🇧🇸",
  BH: "🇧🇭",
  BD: "🇧🇩",
  BB: "🇧🇧",
  BY: "🇧🇾",
  BE: "🇧🇪",
  BZ: "🇧🇿",
  BJ: "🇧🇯",
  BM: "🇧🇲",
  BT: "🇧🇹",
  BO: "🇧🇴",
  BA: "🇧🇦",
  BW: "🇧🇼",
  BV: "🇧🇻",
  BR: "🇧🇷",
  IO: "🇮🇴",
  BN: "🇧🇳",
  BG: "🇧🇬",
  BF: "🇧🇫",
  BI: "🇧🇮",
  KH: "🇰🇭",
  CM: "🇨🇲",
  CA: "🇨🇦",
  CV: "🇨🇻",
  KY: "🇰🇾",
  CF: "🇨🇫",
  TD: "🇹🇩",
  CL: "🇨🇱",
  CN: "🇨🇳",
  CX: "🇨🇽",
  CC: "🇨🇨",
  CO: "🇨🇴",
  KM: "🇰🇲",
  CG: "🇨🇬",
  CD: "🇨🇩",
  CK: "🇨🇰",
  CR: "🇨🇷",
  CI: "🇨🇮",
  HR: "🇭🇷",
  CU: "🇨🇺",
  CY: "🇨🇾",
  CZ: "🇨🇿",
  DK: "🇩🇰",
  DJ: "🇩🇯",
  DM: "🇩🇲",
  DO: "🇩🇴",
  EC: "🇪🇨",
  EG: "🇪🇬",
  SV: "🇸🇻",
  GQ: "🇬🇶",
  ER: "🇪🇷",
  EE: "🇪🇪",
  ET: "🇪🇹",
  FK: "🇫🇰",
  FO: "🇫🇴",
  FJ: "🇫🇯",
  FI: "🇫🇮",
  FR: "🇫🇷",
  GF: "🇬🇫",
  PF: "🇵🇫",
  TF: "🇹🇫",
  GA: "🇬🇦",
  GM: "🇬🇲",
  GE: "🇬🇪",
  DE: "🇩🇪",
  GH: "🇬🇭",
  GI: "🇬🇮",
  GR: "🇬🇷",
  GL: "🇬🇱",
  GD: "🇬🇩",
  GP: "🇬🇵",
  GU: "🇬🇺",
  GT: "🇬🇹",
  GN: "🇬🇳",
  GW: "🇬🇼",
  GY: "🇬🇾",
  HT: "🇭🇹",
  HM: "🇭🇲",
  VA: "🇻🇦",
  HN: "🇭🇳",
  HK: "🇭🇰",
  HU: "🇭🇺",
  IS: "🇮🇸",
  IN: "🇮🇳",
  ID: "🇮🇩",
  IR: "🇮🇷",
  IQ: "🇮🇶",
  IE: "🇮🇪",
  IL: "🇮🇱",
  IT: "🇮🇹",
  JM: "🇯🇲",
  JP: "🇯🇵",
  JO: "🇯🇴",
  KZ: "🇰🇿",
  KE: "🇰🇪",
  KI: "🇰🇮",
  KP: "🇰🇵",
  KR: "🇰🇷",
  KW: "🇰🇼",
  KG: "🇰🇬",
  LA: "🇱🇦",
  LV: "🇱🇻",
  LB: "🇱🇧",
  LS: "🇱🇸",
  LR: "🇱🇷",
  LY: "🇱🇾",
  LI: "🇱🇮",
  LT: "🇱🇹",
  LU: "🇱🇺",
  MO: "🇲🇴",
  MK: "🇲🇰",
  MG: "🇲🇬",
  MW: "🇲🇼",
  MY: "🇲🇾",
  MV: "🇲🇻",
  ML: "🇲🇱",
  MT: "🇲🇹",
  MH: "🇲🇭",
  MQ: "🇲🇶",
  MR: "🇲🇷",
  MU: "🇲🇺",
  YT: "🇾🇹",
  MX: "🇲🇽",
  FM: "🇫🇲",
  MD: "🇲🇩",
  MC: "🇲🇨",
  MN: "🇲🇳",
  MS: "🇲🇸",
  MA: "🇲🇦",
  MZ: "🇲🇿",
  MM: "🇲🇲",
  NA: "🇳🇦",
  NR: "🇳🇷",
  NP: "🇳🇵",
  NL: "🇳🇱",
  NC: "🇳🇨",
  NZ: "🇳🇿",
  NI: "🇳🇮",
  NE: "🇳🇪",
  NG: "🇳🇬",
  NU: "🇳🇺",
  NF: "🇳🇫",
  MP: "🇲🇵",
  NO: "🇳🇴",
  OM: "🇴🇲",
  PK: "🇵🇰",
  PW: "🇵🇼",
  PS: "🇵🇸",
  PA: "🇵🇦",
  PG: "🇵🇬",
  PY: "🇵🇾",
  PE: "🇵🇪",
  PH: "🇵🇭",
  PN: "🇵🇳",
  PL: "🇵🇱",
  PT: "🇵🇹",
  PR: "🇵🇷",
  QA: "🇶🇦",
  RE: "🇷🇪",
  RO: "🇷🇴",
  RU: "🇷🇺",
  RW: "🇷🇼",
  SH: "🇸🇭",
  KN: "🇰🇳",
  LC: "🇱🇨",
  PM: "🇵🇲",
  VC: "🇻🇨",
  WS: "🇼🇸",
  SM: "🇸🇲",
  ST: "🇸🇹",
  SA: "🇸🇦",
  SN: "🇸🇳",
  SC: "🇸🇨",
  SL: "🇸🇱",
  SG: "🇸🇬",
  SK: "🇸🇰",
  SI: "🇸🇮",
  SB: "🇸🇧",
  SO: "🇸🇴",
  ZA: "🇿🇦",
  GS: "🇬🇸",
  ES: "🇪🇸",
  LK: "🇱🇰",
  SD: "🇸🇩",
  SR: "🇸🇷",
  SJ: "🇸🇯",
  SZ: "🇸🇿",
  SE: "🇸🇪",
  CH: "🇨🇭",
  SY: "🇸🇾",
  TW: "🇹🇼",
  TJ: "🇹🇯",
  TZ: "🇹🇿",
  TH: "🇹🇭",
  TL: "🇹🇱",
  TG: "🇹🇬",
  TK: "🇹🇰",
  TO: "🇹🇴",
  TT: "🇹🇹",
  TN: "🇹🇳",
  TR: "🇹🇷",
  TM: "🇹🇲",
  TC: "🇹🇨",
  TV: "🇹🇻",
  UG: "🇺🇬",
  UA: "🇺🇦",
  AE: "🇦🇪",
  GB: "🇬🇧",
  US: "🇺🇸",
  UM: "🇺🇲",
  UY: "🇺🇾",
  UZ: "🇺🇿",
  VU: "🇻🇺",
  VE: "🇻🇪",
  VN: "🇻🇳",
  VG: "🇻🇬",
  VI: "🇻🇮",
  WF: "🇼🇫",
  EH: "🇪🇭",
  YE: "🇾🇪",
  ZM: "🇿🇲",
  ZW: "🇿🇼",
  AX: "🇦🇽",
  BQ: "🇧🇶",
  CW: "🇨🇼",
  GG: "🇬🇬",
  IM: "🇮🇲",
  JE: "🇯🇪",
  ME: "🇲🇪",
  BL: "🇧🇱",
  MF: "🇲🇫",
  RS: "🇷🇸",
  SX: "🇸🇽",
  SS: "🇸🇸",
  XK: "🇽🇰",
};

const getAllCountries = (): CountryData[] => {
  return Country.getAllCountries().map((country) => ({
    code: country.isoCode,
    name: country.name,
    flag: flagEmojis[country.isoCode || "🏳️"],
  }));
};

const countries: CountryData[] = getAllCountries();

// Nhóm các quốc gia và sắp xếp theo chữ cái đầu

const getGroupedCountries = () => {
  const grouped: { [key: string]: CountryData[] } = {};

  countries.forEach((country) => {
    const fisrtLetter = country.name.charAt(0).toUpperCase();

    // kiểm tra kí tự đầu của các quốc gia
    if (!grouped[fisrtLetter]) {
      grouped[fisrtLetter] = [];
    }

    grouped[fisrtLetter].push(country);
  });

  // Trả về đối tượng đã đc sắp xếp
  return Object.keys(grouped)
    .sort()
    .map((letter) => ({
      letter,
      countries: grouped[letter].sort((a, b) => a.name.localeCompare(b.name)),
    }));
};

const groupedCountries = getGroupedCountries();

const CountryPicker = ({
  selectCountry,
  onSelectCountry,
}: CountryPickerProps) => {
  // khởi tạo 2 cái trạng thái
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSreachQuery] = useState("");

  const filterCountries = useMemo(() => {
    // Nếu ko tìm thấy kiểu dữ liệu rỗng thì trả về null
    if (!searchQuery.trim()) {
      return countries;
    }

    return countries.filter((country) => {
      return (
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [searchQuery, countries]);

  // khi chuyển sang nước khác thì cập nhật lại dữ liệu
  const handleSelectCountry = (country: CountryData) => {
    onSelectCountry(country);
    setModalVisible(false);
    setSreachQuery("");
  };

  const renderCountryitem = ({ item }: { item: CountryData }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => handleSelectCountry(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.flag}>{item.flag}</Text>

      <View style={styles.content}>
        <Text style={styles.name}> {item.name} </Text>
        <Text style={styles.code}>{item.code}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderGroupItem = ({
    item,
  }: {
    item: { letter: string; countries: CountryData[] };
  }) => (
    <View>
      <View style={styles.headerContainer}>
        <Text style={styles.HeaderText}> {item.letter}</Text>
      </View>

      {item.countries.map((country, index) => (
        <TouchableOpacity
          onPress={() => handleSelectCountry(country)}
          activeOpacity={0.7}
          key={`${item.letter} - ${index} `}
          style={styles.groupItemContainer}
        >
          <Text style={styles.FlagText}>{country.flag}</Text>
          <View style={styles.contentWrapper}>
            <Text style={styles.countryName}>{country.name}</Text>
            <Text style={styles.code}>{country.code}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View>
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <View style={styles.contentWrapper1}>
          {selectCountry ? (
            <>
              <Text style={styles.FlagText}>{selectCountry.flag}</Text>
              <Text style={styles.countryName2}>{selectCountry.name}</Text>
            </>
          ) : (
            <Text style={styles.placeholderText}>Select Country</Text>
          )}
        </View>
        <Text style={styles.dropdownIcon}>▼</Text>
      </TouchableOpacity>

      {/* Modal Button */}

      <Modal
        animationType="slide"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        // Yêu cầu lệnh đống lại lệnh modalVisible
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.headerConatiner}>
            <Text style={styles.headerTitle}>Select Country</Text>

            <TouchableOpacity
              onPress={() => {
                setModalVisible(false);
                setSreachQuery("");
              }}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          {/* Search Input */}
          <View style={styles.searchContanier}>
            <TextInput
              value={searchQuery}
              onChangeText={setSreachQuery}
              placeholder="Search country by name or code...?"
              autoFocus={true}
              style={styles.searchInput}
            ></TextInput>
            <Text style={styles.tipText}>
              {" "}
              Tip: Type the exact country name or code to auto-select
            </Text>
          </View>

          {/* countrylist */}

          <View style={{ flex: 1, position: "relative" }}>
            {searchQuery.trim() ? (
              <FlatList
                data={filterCountries}
                keyExtractor={(item) => item.code}
                renderItem={renderCountryitem}
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
                scrollEnabled={true}
                nestedScrollEnabled={true}
              />
            ) : (
              <FlatList
                data={groupedCountries}
                keyExtractor={(item) => item.letter}
                renderItem={renderGroupItem}
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
                scrollEnabled={true}
                nestedScrollEnabled={true}
              />
            )}
          </View>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default CountryPicker;

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#ffffff",
  },
  flag: {
    fontSize: 24,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  name: {
    color: "#1F2937",
    fontWeight: "500",
    fontSize: 16,
  },
  code: {
    color: "#6B7280",
    fontSize: 14,
  },
  headerContainer: {
    backgroundColor: "F3F4F6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomColor: "E5E7EB",
    borderBottomWidth: 0.6,
  },
  HeaderText: {
    color: "374151",
    fontSize: 18,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  FlagText: {
    fontSize: 26,
    marginRight: 16,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  countryName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1F2937",
    marginBottom: 8,
  },
  countryCode: {
    fontSize: 15,
    color: "#6b7280",
  },
  selectorContainer: {
    backgroundColor: "#F9FAF5",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  contentWrapper1: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  countryName2: {
    color: "#1F2937",
    fontWeight: "500",
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  dropdownIcon: {
    color: "#9CA3AF",
    fontSize: 18,
  },
  safeArea: {
    backgroundColor: "#FFFFFF",
    flex: 1,
  },
  headerConatiner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
  },
  cancelButton: {
    padding: 6,
  },
  cancelText: {
    color: "#2563EB",
    fontWeight: "600",
    fontSize: 16,
  },
  searchContanier: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  searchInput: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: "#1F2937",
    fontSize: 16,
    width: "100%",
  },
  tipText: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
  },
  groupItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#ffffff",
  },
});
