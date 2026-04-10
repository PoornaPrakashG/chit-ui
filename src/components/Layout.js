import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      <div className="body">
        <Sidebar />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}