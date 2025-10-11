import {Routes, Route, Navigate} from "react-router-dom";
import Nav from "./components/Nav/Nav";
import Header from "./components/Header/Header";
import EmployeeDirectory from "./components/EmployeeDirectory/EmployeeDirectory";
import Organization from "./components/Organization/Organization";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Nav />
      <Header />
      <Routes>
        <Route path="/employees" element={<EmployeeDirectory />} />
        <Route path="/organization" element={<Organization />} />
        <Route path="/" element={<Navigate to="/employees" replace />} />
        <Route path="*" element={<Navigate to="/employees" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;