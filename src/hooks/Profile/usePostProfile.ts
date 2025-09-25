import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../useAuth";
import type { UserProfile } from "./useGetProfile";

export function usePostProfile() {
  const { user } = useAuth();

  const saveProfile = async (profile: UserProfile) => {
    if (!user) throw new Error("Utilisateur non connecté");
    const ref = doc(db, "profiles", user.uid);
    await setDoc(ref, profile, { merge: true });
  };

  return { saveProfile };
}
