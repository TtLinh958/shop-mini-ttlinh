import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Gọi dữ liệu một lần khi trang được hiển thị (mảng phụ thuộc rỗng [])
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const filtered = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });
  const visible = onlyInStock
    ? filtered.filter((p) => p.stock > 0)
    : filtered;

  return (
    <>
      <SearchBar
        keyword={keyword}
        category={category}
        sort={sort}
        categories={getCategories(products)}
        onlyInStock={onlyInStock}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onOnlyInStockChange={setOnlyInStock}
      />
      <ProductList title="Sản phẩm" items={visible} />
    </>
  );
}