import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../config/firebase";
import { useAuth } from "./useAuth";

export interface DbUser {
  id: string;
  displayName: string;
  email: string;
}

export function useUsers() {
  const { user } = useAuth();
  const [users, setUsers] = useState<DbUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = ref(db, "users");
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val() as Record<string, { displayName: string; email: string }> | null;
      if (data) {
        const list = Object.entries(data)
          .filter(([id]) => id !== user?.uid)
          .map(([id, u]) => ({ id, displayName: u.displayName, email: u.email }));
        setUsers(list);
      } else {
        setUsers([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user?.uid]);

  return { users, loading };
}
