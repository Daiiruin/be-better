import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useProfileStore } from "../../stores/useProfileStore";
import type { UserProfile } from "../../types/UserProfile";
import { useAuth } from "../useAuth";

export function usePostProfile() {
  const { user } = useAuth();
  const { setProfile } = useProfileStore();

  const saveProfile = async (profile: UserProfile) => {
    if (!user) throw new Error("Utilisateur non connecté");
    const ref = doc(db, "profiles", user.uid);
    await setDoc(ref, profile, { merge: true });
    setProfile(profile);
  };

  return { saveProfile };
}
