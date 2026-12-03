import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const isOutOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        {isOutOfStock && <span className="badge-out-of-stock">Hết hàng</span>}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button
          className="btn"
          disabled={isOutOfStock}
          onClick={() => add(product)}
        >
          {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </div>
  );
}