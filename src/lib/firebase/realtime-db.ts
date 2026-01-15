import { ref, onValue, get } from "firebase/database";
import { realtimeDb } from "./config";

export const subscribeToCounter = (callback: (count: number) => void) => {
  if (!realtimeDb) {
    // Return initial value and a no-op unsubscribe
    callback(0);
    return () => {};
  }

  const counterRef = ref(realtimeDb, "counters/resumes/total");
  return onValue(counterRef, (snapshot) => {
    callback(snapshot.val() || 0);
  });
};

export const getCounter = async (): Promise<number> => {
  if (!realtimeDb) {
    return 0;
  }

  const counterRef = ref(realtimeDb, "counters/resumes/total");
  const snapshot = await get(counterRef);
  return snapshot.val() || 0;
};
