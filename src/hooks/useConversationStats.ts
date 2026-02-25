import { useEffect, useState } from "react";
import { ref, query, orderByChild, startAt, onValue } from "firebase/database";
import { db } from "../config/firebase";
import { getConversationId } from "./useMessages";

export interface HourBucket {
  hour: number;
  count: number;
}

function buildEmptyBuckets(): HourBucket[] {
  return Array.from({ length: 24 }, (_, i) => ({ hour: i, count: 0 }));
}

export function useConversationStats(myUid: string, otherUid: string) {
  const [chartData, setChartData] = useState<HourBucket[]>(buildEmptyBuckets);
  const [totalMessages, setTotalMessages] = useState(0);

  useEffect(() => {
    const conversationId = getConversationId(myUid, otherUid);
    const since = Date.now() - 24 * 60 * 60 * 1000;
    const messagesQuery = query(
      ref(db, `messages/${conversationId}`),
      orderByChild("timestamp"),
      startAt(since),
    );

    const unsubscribe = onValue(messagesQuery, (snapshot) => {
      const data = snapshot.val() as Record<string, { timestamp: number }> | null;
      const msgs = data ? Object.values(data) : [];

      const buckets = buildEmptyBuckets();
      const now = Date.now();

      for (const msg of msgs) {
        const hoursAgo = Math.floor((now - msg.timestamp) / (60 * 60 * 1000));
        if (hoursAgo >= 0 && hoursAgo < 24) {
          buckets[23 - hoursAgo].count++;
        }
      }

      setChartData(buckets);
      setTotalMessages(msgs.length);
    });

    return () => unsubscribe();
  }, [myUid, otherUid]);

  return { chartData, totalMessages };
}
