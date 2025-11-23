import ProductPage from "./components/ProductPage";
import LoginPage from "./components/LoginPage";
import { Toaster } from "react-hot-toast";

function App() {
  const token = localStorage.getItem("token");

  if (!token) return <LoginPage onLogin={() => window.location.reload()} />;

  return (
    <>
      <Toaster position="bottom-right" />
      <ProductPage />;
    </>
  )
}

export default App;
