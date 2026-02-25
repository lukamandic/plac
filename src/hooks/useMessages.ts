import { useEffect, useState } from "react";
import { ref, push, query, orderByChild, onValue } from "firebase/database";
import { db } from "../config/firebase";

export interface DbMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
}

export function getConversationId(uid1: string, uid2: string) {
  return [uid1, uid2].sort().join("_");
}

export function useMessages(myUid: string, otherUid: string) {
  const [messages, setMessages] = useState<DbMessage[]>([]);

  useEffect(() => {
    const conversationId = getConversationId(myUid, otherUid);
    const messagesQuery = query(
      ref(db, `messages/${conversationId}`),
      orderByChild("timestamp"),
    );

    const unsubscribe = onValue(messagesQuery, (snapshot) => {
      const data = snapshot.val() as Record<string, Omit<DbMessage, "id">> | null;
      if (data) {
        setMessages(Object.entries(data).map(([id, msg]) => ({ id, ...msg })));
      } else {
        setMessages([]);
      }
    });

    return () => unsubscribe();
  }, [myUid, otherUid]);

  const sendMessage = async (text: string) => {
    const conversationId = getConversationId(myUid, otherUid);
    await push(ref(db, `messages/${conversationId}`), {
      senderId: myUid,
      receiverId: otherUid,
      text,
      timestamp: Date.now(),
    });
  };

  return { messages, sendMessage };
}
