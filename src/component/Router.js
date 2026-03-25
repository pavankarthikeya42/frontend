import React from "react";
import { Routes, Route } from "react-router";

import Hero from "./Hero";
import Treatment from "./Treatment";
import Offer from "./Offer";
import Contact from "./Contact";
import Login from "./Login";
import Appointment from "./Appointment";
import NewUser from "./NewUser";
import Forget from "./Forget";
import ProtectedRoute from "./ProtectedRoute";
import Patient from "./Admin/patient";
import Adimin from "./Admin/Adimin";
import Doctor from "./Admin/Doctor";
import PatientHome from "./Admin/PatientHome";
import TreatmentsPage from "./Admin/TreatmentsPage";
import SubTreatmentsPage from "./Admin/SubTreatmentsPage";
import LocationsPage from "./Admin/LocationsPage";
import DoctorHome from "./Admin/DoctorHome";
import PatientsPage from "./Admin/PatientsPage";
import CompletedPatientsPage from "./Admin/CompletedPatientsPage";
import AdminDashboard from "./Admin/AdminDashboard";
import DoctorsPage from "./Admin/DoctorsPage";
import UsersPage from "./Admin/UsersPage";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/treatment" element={<Treatment />} />
      <Route path="/offers" element={<Offer />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/appointment" element={<Appointment />} />
      <Route path="/login" element={<Login />} />
      <Route path="/newuser" element={<NewUser />} />
      <Route path="/forget" element={<Forget />} />

      <Route
        path="/doctor"
        element={
          <ProtectedRoute role="doctor">
            <Doctor />
          </ProtectedRoute>
        }
      >
        <Route index element={<DoctorHome />} />
        <Route path="treatments" element={<TreatmentsPage />} />
        <Route path="sub-treatments" element={<SubTreatmentsPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="patients" element={<PatientsPage />} />
        <Route path="completed" element={<CompletedPatientsPage />} />
      </Route>
      <Route
        path="/patient"
        element={
          <ProtectedRoute role="patient">
            <Patient />
          </ProtectedRoute>
        }
      >
        <Route index element={<PatientHome />} />
        <Route path="/patient/history" element={<PatientHome />} />
      </Route>
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <Adimin />
          </ProtectedRoute>
        }
      >

        <Route index element={<AdminDashboard />} />

        <Route path="users" element={<UsersPage />} />
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="treatments" element={<TreatmentsPage />} />
        <Route path="sub-treatments" element={<SubTreatmentsPage />} />
        <Route path="locations" element={<LocationsPage />} />
        

      </Route>

    </Routes>
  );
};

export default Router;