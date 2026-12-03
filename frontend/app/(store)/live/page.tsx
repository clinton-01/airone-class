import { Footer } from "../_parts/footer";
import { Header } from "../_parts/header";
import { CatalogView } from "./catalog-view";

export default function LiveCatalogPage() {
  return (
    <>
      <Header />
      <main className="lab-gutter mx-auto min-h-[50vh] max-w-6xl py-16 md:py-20">
        <header className="pb-10 text-center">
          <p className="lab-type text-[12px] uppercase tracking-[0.16em] text-[var(--lab-grey)]">Aironé fragrances</p>
          <h1 className="lab-title mt-3 text-[32px] md:text-[42px]">Live catalog</h1>
          <p className="lab-type mt-3 text-[14px] text-[var(--lab-grey)]">What is available from the house today.</p>
        </header>
        <CatalogView />
      </main>
      <Footer />
    </>
  );
}
