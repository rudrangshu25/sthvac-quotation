import NavbarPage from "../../components/NavbarPage";
import Footer from "../../components/Footer";
import ScrollToTop from "../../components/ui/scroll-top-arrow";


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarPage />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
