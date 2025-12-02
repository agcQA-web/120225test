import Header from "./Header";
import CategoryBar from "./CategoryBar";
import PropertyGrid from "./PropertyGrid";
import Footer from "./Footer";

function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <CategoryBar />
      
      {/* Main Content */}
      <main className="max-w-[2520px] mx-auto px-6 sm:px-10 lg:px-20 py-8 flex-1">
        <PropertyGrid />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
