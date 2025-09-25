import { useEffect, useState } from "react";
import { useGetProfile } from "../hooks/Profile/useGetProfile";
import { usePostProfile } from "../hooks/Profile/usePostProfile";
import Layout from "../layout/Layout";

export default function ProfilePage() {
  const { profile, loading } = useGetProfile();
  const { saveProfile } = usePostProfile();
  const [form, setForm] = useState(profile);

  // Sync profil récupéré → form local
  useEffect(() => {
    if (profile) setForm(profile);
  }, [profile]);

  const handleSave = async () => {
    if (!form) return;
    await saveProfile(form);
    alert("Profil mis à jour ✅");
  };

  if (loading) return <p>Chargement...</p>;
  if (!form) return <p>Impossible de charger le profil</p>;

  return (
    <Layout>
      <h1>Mon profil</h1>
      <label>
        Taille (cm) :
        <input
          type="number"
          value={form.height ?? ""}
          onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
        />
      </label>
      <br />
      <label>
        Poids actuel (kg) :
        <input
          type="number"
          value={form.weight ?? ""}
          onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
        />
      </label>
      <br />
      <label>
        Objectif de poids (kg) :
        <input
          type="number"
          value={form.goal ?? ""}
          onChange={(e) => setForm({ ...form, goal: Number(e.target.value) })}
        />
      </label>
      <br />
      <button onClick={handleSave}>Enregistrer</button>
    </Layout>
  );
}
