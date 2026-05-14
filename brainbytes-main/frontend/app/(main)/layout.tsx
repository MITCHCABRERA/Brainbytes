import Sidebar from "./sidebar";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-1 flex overflow-auto justify-center w-full">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;