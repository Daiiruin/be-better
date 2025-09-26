import { useEffect, useState } from "react";
import { Flex } from "../components/atoms/Flex";
import { useGetProfile } from "../hooks/Profile/useGetProfile";
import { usePostProfile } from "../hooks/Profile/usePostProfile";
import { useAuth } from "../hooks/useAuth";
import Layout from "../layout/Layout";

export default function ProfilePage() {
  const { profile, loading } = useGetProfile();
  const { saveProfile } = usePostProfile();
  const { logout } = useAuth();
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
      <h2>Mon profil</h2>
      <Flex direction="column" gap={16}>
        <Flex direction="column" gap={4}>
          <p>
            Taille <span className="secondary">cm :</span>
          </p>
          <input
            type="number"
            value={form.height ?? ""}
            onChange={(e) =>
              setForm({ ...form, height: Number(e.target.value) })
            }
          />
        </Flex>
        <Flex direction="column" gap={4}>
          <p>
            Poids actuel <span className="secondary">kg :</span>
          </p>
          <input
            type="number"
            value={form.weight ?? ""}
            onChange={(e) =>
              setForm({ ...form, weight: Number(e.target.value) })
            }
          />
        </Flex>
        <Flex direction="column" gap={4}>
          <p>
            Objectif de poids <span className="secondary">kg</span> :
          </p>
          <input
            type="number"
            value={form.goal ?? ""}
            onChange={(e) => setForm({ ...form, goal: Number(e.target.value) })}
          />
        </Flex>
        <button className="primary" onClick={handleSave}>
          Enregistrer
        </button>
        <button className="logout" onClick={logout}>
          Déconnexion
        </button>
      </Flex>
    </Layout>
  );
}
