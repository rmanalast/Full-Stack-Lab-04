import { Routes, Route, Navigate } from "react-router-dom";
import Nav from "./components/Nav/Nav";
import Header from "./components/Header/Header";
import { EmployeePage } from "./pages/EmployeePage";
import { OrganizationPage } from "./pages/OrganizationPage";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Nav />
      <Header />
      <Routes>
        <Route path="/employees" element={<EmployeePage />} />
        <Route path="/organization" element={<OrganizationPage />} />
        <Route path="/" element={<Navigate to="/employees" replace />} />
        <Route path="*" element={<Navigate to="/employees" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;