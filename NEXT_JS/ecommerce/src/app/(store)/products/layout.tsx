import ProductSidebar from "@/components/products/ProductSidebar";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:px-8 lg:flex-row">
      <ProductSidebar />
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
