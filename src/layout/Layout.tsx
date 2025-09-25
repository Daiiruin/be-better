import BottomNav from "../components/BottomNav";

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div style={{ paddingBottom: "70px" }}>
      <main style={{ padding: 20 }}>{children}</main>
      <BottomNav />
    </div>
  );
}
