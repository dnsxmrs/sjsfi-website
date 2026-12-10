import Navbar from "./Navbar";
import Footer from "./Footer";
import Chatbot from "./Chatbot";
import PageVisitTracker from "./PageVisitTracker";

export default function SiteChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {children}
      <PageVisitTracker />
      <Chatbot />
      <Footer />
    </div>
  );
}
