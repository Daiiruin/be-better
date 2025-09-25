import { useGetProfile } from "../hooks/Profile/useGetProfile";
import { useAuth } from "../hooks/useAuth";
import Layout from "../layout/Layout";

export default function Dashboard() {
  const { user } = useAuth();
  const { profile, loading } = useGetProfile();

  if (loading) return <p>Chargement...</p>;

  return (
    <Layout>
      <h1>Dashboard</h1>
      {user && <p>Bienvenue {user.email}</p>}
      {profile && (
        <div>
          <p>Taille : {profile.height} cm</p>
          <p>Poids : {profile.weight} kg</p>
          <p>Objectif : {profile.goal} kg</p>
        </div>
      )}
    </Layout>
  );
}
