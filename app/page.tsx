import Header from "@/components/Header";
import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <Banner />
        <Categories />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  );
}
