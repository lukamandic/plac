import { useEffect, useState } from "react";
import { ref, onValue, set, remove } from "firebase/database";
import { db } from "../config/firebase";
import { useAuth } from "./useAuth";

export function usePinnedUsers() {
  const { user } = useAuth();
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!user) return;
    const pinnedRef = ref(db, `users/${user.uid}/pinnedUsers`);
    const unsubscribe = onValue(pinnedRef, (snapshot) => {
      const data = snapshot.val() as Record<string, true> | null;
      setPinnedIds(data ? Object.keys(data) : []);
    });
    return () => unsubscribe();
  }, [user?.uid]);

  const togglePin = async (userId: string) => {
    if (!user) return;
    const pinRef = ref(db, `users/${user.uid}/pinnedUsers/${userId}`);
    if (pinnedIds.includes(userId)) {
      await remove(pinRef);
    } else {
      await set(pinRef, true);
    }
  };

  return { pinnedIds, togglePin };
}
