import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { useProfileStore } from "../../stores/useProfileStore";
import type { UserProfile } from "../../types/UserProfile";
import { useAuth } from "../useAuth";

export function useGetProfile() {
  const { user } = useAuth();
  const { profile, setProfile } = useProfileStore();
  const [loading, setLoading] = useState(!profile);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user || profile) {
        setLoading(false);
        return;
      }
      const ref = doc(db, "profiles", user.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setProfile(snap.data() as UserProfile);
      } else {
        setProfile({ height: null, weight: null, goal: null });
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user, profile, setProfile]);

  return { profile, loading };
}
