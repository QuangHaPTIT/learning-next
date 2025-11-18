export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
        {children}
        <h1 className="bg-blue-500 font-bold">This is a advertisement</h1>
    </>
  );
}
