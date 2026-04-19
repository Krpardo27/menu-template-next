import Header from "@/src/components/ui/Header";
import Logo from "@/src/components/ui/Logo";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main
        className="
          flex-1
          overflow-hidden
          relative
          z-10
          max-w-7xl
        "
      >
        {children}
      </main>
    </>
  );
}
