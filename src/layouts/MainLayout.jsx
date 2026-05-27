import Navbar from "../components/common/Navbar/Navbar";
import Footer from "../components/common/Footer/Footer";

export default function MainLayout({ children }) {

  return (
    <>
      <Navbar />

      <main>
        {children}
      </main>

      <Footer />
    </>
  );

}