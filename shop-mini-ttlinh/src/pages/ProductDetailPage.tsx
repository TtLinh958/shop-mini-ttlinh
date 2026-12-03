import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    getProducts()
      .then((list) => {
        const current = list.find((p) => p.id === Number(id));
        setProduct(current);
        if (current) {
          // Tối đa 3 sản phẩm cùng danh mục, không gồm sản phẩm đang xem
          const sameCategory = list
            .filter((p) => p.category === current.category && p.id !== current.id)
            .slice(0, 3);
          setRelated(sameCategory);
        } else {
          setRelated([]);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          {/* Bài tập 1: Link bấm vào xem toàn bộ sản phẩm cùng danh mục */}
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category category-link"
          >
            Danh mục: {product.category} →
          </Link>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">
            {formatPrice(product.price)}
          </p>
          <p>{product.description}</p>
          <p>Còn lại: {product.stock} sản phẩm</p>
          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      {/* Bài tập 2: Khu vực Sản phẩm tương tự */}
      {related.length > 0 && (
        <div className="related-section">
          <ProductList title="Sản phẩm tương tự" items={related} />
        </div>
      )}
    </>
  );
}