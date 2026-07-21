import { useRef } from "react";
import { Alert, Platform, StyleSheet, Text, View } from "react-native";
import Swipeable, {
  SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, { SharedValue, useAnimatedStyle } from "react-native-reanimated";
import { deleteMeal } from "../storage/meals";
import * as Haptics from 'expo-haptics';

type MealItemProps = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  onDelete: () => void;
};

export default function MealItem({
  id,
  name,
  calories,
  protein,
  carbs,
  fat,
  onDelete,
}: MealItemProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);

  const confirmDelete = async () => {
    const confirmed =
      Platform.OS === "web"
        ? window.confirm(`Remove "${name}" from your log?`)
        : await new Promise<boolean>((resolve) => {
            Alert.alert(
              "Delete meal",
              `Remove "${name}" from your log?`,
              [
                { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
                { text: "Delete", style: "destructive", onPress: () => resolve(true) },
              ],
              { cancelable: true, onDismiss: () => resolve(false) },
            );
          });

    if (confirmed) {
      await deleteMeal(id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onDelete();
    } else {
      swipeableRef.current?.close();
    }
  };

  const renderRightActions = (progress: SharedValue<number>) => {
    const animatedStyle = useAnimatedStyle(() => ({
      opacity: progress.value,
    }));

    return (
      <Animated.View style={[styles.deleteAction, animatedStyle]}>
        <Text style={styles.deleteActionText} onPress={confirmDelete}>
          Delete
        </Text>
      </Animated.View>
    );
  };

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      rightThreshold={40}
      friction={2}
      overshootRight={false}
    >
      <View style={styles.container}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.macros}>
          {calories} cal • {protein}g P • {carbs}g C • {fat}g F
        </Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#141414",
  },
  macros: {
    fontSize: 13,
    color: "#6b6b76",
    marginTop: 4,
  },
  deleteAction: {
    backgroundColor: "#d64545",
    justifyContent: "center",
    alignItems: "center",
    width: 88,
    borderRadius: 10,
    marginBottom: 10,
  },
  deleteActionText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
});
