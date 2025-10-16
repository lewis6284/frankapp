import Header from "./Header";
import { WhatsAppFab } from "./WhatsAppFab";

const HomeLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-white pt-16">
        <WhatsAppFab/>
        {children}
      </main>
    </div>
  );
};

export default HomeLayout;
