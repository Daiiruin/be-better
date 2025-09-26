import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { Flex } from "../components/atoms/Flex";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      console.log("connecté");
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error("Erreur login:", err.message);
        setError("Mail ou mot de passe incorrect. Veuillez réessayer.");
      } else {
        console.error("Erreur login inconnue:", err);
        setError("Une erreur inconnue est survenue.");
      }
    }
  };

  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      gap={24}
      style={{ height: "100vh", width: "100%", padding: 24 }}
    >
      <h2>Se connecter</h2>
      <form onSubmit={handleSubmit} style={{ width: "100%" }}>
        <Flex direction="column" gap={24} style={{ width: "100%" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ paddingRight: "40px", width: "100%" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                height: 24,
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#555",
              }}
            >
              {showPassword ? <Eye size={24} /> : <EyeClosed size={24} />}
            </button>
          </div>
          {error && <p className="error">{error}</p>}
          <button className="primary" type="submit">
            Connexion
          </button>
        </Flex>
      </form>
    </Flex>
  );
}
