import { colors, globalStyles } from "@/src/style/global";
import { Text, View } from "react-native";

export default function HomeHeader() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View style={globalStyles.header}>
      <Text style={styles.date}>{currentDate}</Text>
    </View>
  );
}

const styles = {
  date: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
};
