import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import UserLayout from "./Components/Layout/User/Layout.jsx";

import GuestHome from "./Pages/Main/GuestHome.jsx";
import Home from "./Pages/User/Home/Home.jsx";
import Stadiums from "./Pages/User/Stadiums/Stadiums.jsx";
import StadiumDetails from "./Pages/User/StadiumDetails/StadiumDetails.jsx";
import Favorites from "./Pages/User/Favorites/Favorites.jsx";
import Booking from "./Pages/User/Booking/Booking.jsx";
import BookingHistory from "./Pages/User/BookingHistory/BookingHistory.jsx";
import Contact from "./Pages/User/Contact/ContactUs.jsx";
import Profile from "./Pages/User/Profile/Profile.jsx";

import ChooseRole from "./Pages/Auth/ChooseRole/ChooseRole.jsx";
import SignUp from "./Pages/Auth/SignUp/SignUp.jsx";
import SignIn from "./Pages/Auth/SignIn/SignIn.jsx";
import ForgotPassword from "./Pages/Auth/ForgotPassword/ForgotPassword.jsx";
import VerifyOtp from "./Pages/Auth/VerifyOtp/VerifyOtp.jsx";
import ResetPassword from "./Pages/Auth/ResetPassword/ResetPassword.jsx";
import { AUTH_PATHS, HOME_BY_ROLE } from "./Pages/Auth/authPaths.js";
import RoleHome from "./Pages/Owner/RoleHome.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Auth */}
      <Route path={AUTH_PATHS.role} element={<ChooseRole />} />
      <Route path={AUTH_PATHS.signUp} element={<SignUp />} />
      <Route path={AUTH_PATHS.signIn} element={<SignIn />} />
      <Route path={AUTH_PATHS.forgot} element={<ForgotPassword />} />
      <Route path={AUTH_PATHS.otp} element={<VerifyOtp />} />
      <Route path={AUTH_PATHS.reset} element={<ResetPassword />} />

      {/* Main / User */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<GuestHome />} />
        <Route path="/home" element={<GuestHome />} />
        <Route path="/user/home" element={<Home />} />
        <Route path="/stadiums" element={<Stadiums />} />
        <Route path="/stadiums/:id" element={<StadiumDetails />} />
        <Route path="/contact_us" element={<Contact />} />
        <Route path="/favorites" element={<ProtectedRoute allowedRoles={["user"]}><Favorites /></ProtectedRoute>} />
        <Route path="/booking" element={<ProtectedRoute allowedRoles={["user"]}><Booking /></ProtectedRoute>} />
        <Route path="/bookinghistory" element={<ProtectedRoute allowedRoles={["user"]}><BookingHistory /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={["user"]}><Profile /></ProtectedRoute>} />
      </Route>

      {/* Owner / Admin */}
      <Route path={HOME_BY_ROLE.owner} element={<ProtectedRoute allowedRoles={["owner"]}><RoleHome title="Owner home" /></ProtectedRoute>} />
      <Route path={HOME_BY_ROLE.admin} element={<ProtectedRoute allowedRoles={["admin"]}><RoleHome title="Admin home" /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;