import {
  View,
  Text,
  Switch,
  ScrollView,
  StyleSheet,
} from "react-native";

import { Settings } from "../hooks/useSettings";

interface Props {
  settings: Settings;
  updateSetting: (
    key: keyof Settings,
    value: boolean
  ) => void;
  error: string;
}

export default function SettingsScreen({
  settings,
  updateSetting,
  error,
}: Props) {
  const background = settings.highContrast
    ? "#000000"
    : "#FFFFFF";

  const textColor = settings.highContrast
    ? "#FFFFFF"
    : "#222222";

  const cardColor = settings.highContrast
    ? "#222222"
    : "#F5F5F5";

  const textSize = settings.largeText ? 22 : 16;

  const options: {
    key: keyof Settings;
    title: string;
    description: string;
  }[] = [
    {
      key: "largeText",
      title: "Large text",
      description:
        "Make artwork information easier to read.",
    },
    {
      key: "highContrast",
      title: "High contrast",
      description:
        "Improve text and background visibility.",
    },
    {
      key: "dataSaving",
      title: "Data-saving mode",
      description:
        "Reduce mobile internet usage.",
    },
  ];

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: background },
      ]}
      contentContainerStyle={styles.content}
    >
      <Text
        style={[
          styles.heading,
          {
            color: textColor,
            fontSize: settings.largeText ? 34 : 28,
          },
        ]}
      >
        Settings
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            color: textColor,
            fontSize: textSize,
          },
        ]}
      >
        Personalise your experience
      </Text>

      {options.map((option) => (
        <View
          key={option.key}
          style={[
            styles.card,
            { backgroundColor: cardColor },
          ]}
        >
          <View style={styles.information}>
            <Text
              style={{
                color: textColor,
                fontSize: textSize,
                fontWeight: "bold",
              }}
            >
              {option.title}
            </Text>

            <Text
              style={{
                color: textColor,
                fontSize: textSize,
                marginTop: 8,
              }}
            >
              {option.description}
            </Text>
          </View>

          <Switch
            value={settings[option.key]}
            onValueChange={(value) =>
              updateSetting(option.key, value)
            }
            accessibilityLabel={option.title}
            accessibilityHint={option.description}
            trackColor={{
              false: "#888888",
              true: "#216344",
            }}
            thumbColor="#FFFFFF"
          />
        </View>
      ))}

      <Text
        style={[
          styles.message,
          {
            color: error
              ? settings.highContrast
                ? "#FFFF00"
                : "#B00020"
              : textColor,
            fontSize: textSize,
          },
        ]}
      >
        {error || "Settings are saved automatically."}
      </Text>

      <Text
        style={[
          styles.source,
          { color: textColor },
        ]}
      >
        Pocket Gallery
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 16,
  },

  heading: {
    fontWeight: "bold",
    marginBottom: 8,
  },

  subtitle: {
    marginBottom: 24,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    minHeight: 100,
    borderRadius: 10,
    marginBottom: 16,
    gap: 12,
  },

  information: {
    flex: 1,
  },

  message: {
    marginTop: 16,
    textAlign: "center",
  },

  source: {
    marginTop: 24,
    fontSize: 14,
    textAlign: "center",
  },
});
