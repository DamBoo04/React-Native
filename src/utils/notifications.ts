import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const CHANNEL_ID = "meal-reminders";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const ensureAndroidChannel = async () => {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: "Meal Reminders",
    importance: Notifications.AndroidImportance.MAX,
  });
};

export const requestPermissions = async (): Promise<boolean> => {
  await ensureAndroidChannel();
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
};

export const scheduleMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
  await ensureAndroidChannel();

  // TEMP TEST TRIGGERS — fire in 5s/10s instead of at noon/6pm so you can see
  // them without waiting. Revert to the DAILY triggers below once confirmed.
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "TheV",
      body: "Don't forget to log your lunch!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      channelId: CHANNEL_ID,
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "TheV",
      body: "Time to log your dinner!",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 10,
      channelId: CHANNEL_ID,
    },
  });

  // Real triggers, restore these after testing:
  // trigger: {
  //   type: Notifications.SchedulableTriggerInputTypes.DAILY,
  //   hour: 12,
  //   minute: 0,
  //   channelId: CHANNEL_ID,
  // },
  // trigger: {
  //   type: Notifications.SchedulableTriggerInputTypes.DAILY,
  //   hour: 18,
  //   minute: 0,
  //   channelId: CHANNEL_ID,
  // },
};

export const cancelMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
