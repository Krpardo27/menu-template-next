import Header from "@/src/components/ui/Header";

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
          flex-1 relative z-10 w-full">
        {children}
      </main>
    </>
  );
}
