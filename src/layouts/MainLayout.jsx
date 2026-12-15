import Navbar from "../components/ui/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-20 min-[701px]:pt-10 lg:pt-15">{children}</main>
    </>
  );
}

export default MainLayout;