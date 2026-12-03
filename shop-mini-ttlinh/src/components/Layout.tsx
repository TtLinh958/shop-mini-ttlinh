import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet /> {/* Nội dung của từng trang sẽ tự động đặt vào đây */}
      </main>
      <Footer />
    </>
  );
}