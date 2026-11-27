import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, showAd = true }) {
  return (
    <div className="layout">
      <Header showAd={showAd} />
      {children}
      <Footer showAd={showAd} />
    </div>
  );
}
