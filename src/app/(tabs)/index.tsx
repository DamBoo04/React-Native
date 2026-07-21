import CopyButton from "@/src/components/CopyButton";
import HomeHeader from "@/src/components/HomeHeader";
import MacroGrid from "@/src/components/MacroGrid";
import RecentMeal from "@/src/components/RecentMeal";
import ReminderToggle from "@/src/components/ReminderToggle";
import ShareButton from "@/src/components/ShareButton";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { getMeals, Meal } from "../../storage/meals";
import { globalStyles } from "../../style/global";

export default function HomeScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log("Loaded meals:", data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>TheV</Text>
        <ShareButton meals={meals} />
      </View>
      <HomeHeader />
      <MacroGrid meals={meals} />
      <CopyButton meals={meals} />
      <ReminderToggle />
      <RecentMeal meals={meals} onDelete={loadMeals} />
    </ScrollView>
  );
}
