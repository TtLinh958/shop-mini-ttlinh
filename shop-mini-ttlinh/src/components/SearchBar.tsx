import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  categories: string[];
  onlyInStock: boolean;
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onOnlyInStockChange: (value: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      {/* 1. Ô tìm kiếm theo tên sản phẩm */}
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />

      {/* 2. Hộp chọn lọc theo danh mục */}
      <select
        value={props.category}
        onChange={(e) => props.onCategoryChange(e.target.value)}
      >
        <option value="">Tất cả danh mục</option>
        {props.categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* 3. Hộp chọn sắp xếp theo giá */}
      <select
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
      >
        <option value="">Sắp xếp mặc định</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>

      {/* 4. Bài tập về nhà: Checkbox chỉ hiện sản phẩm còn hàng */}
      <label className="stock-checkbox">
        <input
          type="checkbox"
          checked={props.onlyInStock}
          onChange={(e) => props.onOnlyInStockChange(e.target.checked)}
        />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}