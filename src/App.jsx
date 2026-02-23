import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";
import Services from "./pages/services/Services";
import Pricing from "./pages/pricing/Pricing";
import PlanDetails from "./pages/planDetails/PlanDetails";
import CustomServices from "./pages/customServices/CustomServices";
import Profile from "./pages/customer/profile/Profile";
import EditAccount from "./pages/customer/editAccount/EditAccount";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />       {/* Home page */}
        <Route path="/login" element={<Login />} /> {/* Login page */}
        <Route path="/signup" element={<Signup />} /> {/* Signup page */}
        <Route path="/services" element={<Services />} /> 
        <Route path="/pricing" element={<Pricing />} /> 
        <Route path="/plandetails" element={<PlanDetails />} /> 
        <Route path="/customservices" element={<CustomServices />} /> 
        <Route path="/profile" element={<Profile />} /> 
        <Route path="/editaccount" element={<EditAccount />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;


