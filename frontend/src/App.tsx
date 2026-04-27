import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import { ProtectedRoute } from "./Components/ProtectedRoute";
import { AdminDashboard } from "./Pages/Admin/AdminDashboard";
import { AdminGestionCategories } from "./Pages/Admin/AdminGestionCategories";
import { AdminGestionLivres } from "./Pages/Admin/AdminGestionLivres";
import { AdminGestionUtilisateurs } from "./Pages/Admin/AdminGestionUtilisateurs";
import { AdminImportBooks } from "./Pages/Admin/AdminImportBooks";
import { UserBookDetails } from "./Pages/User/UserBookDetails";
import { UserCatalogue } from "./Pages/User/UserCatalogue";
import { UserDashboard } from "./Pages/User/UserDashboard";
import { UserFavorites } from "./Pages/User/UserFavorites";
import { UserHistoriques } from "./Pages/User/UserHistoriques";
import { UserProfile } from "./Pages/User/UserProfile";
import { BookDetail } from "./Pages/Visited/BookDetails";
import { Catalogue } from "./Pages/Visited/Catalogue";
import { Connexion } from "./Pages/Visited/Connexion";
import { Home } from "./Pages/Visited/Home";
import { Inscription } from "./Pages/Visited/Inscription";
import {} from "./Pages/Admin/GestionUtilisateursDetails"

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/visited/Home" replace />} />

        {/* Pages pour le public */}
        <Route path="/visited/Home" element={<Home />} />
        <Route path="/visited/Catalogue" element={<Catalogue />} />
        <Route path="/visited/Connexion" element={<Connexion />} />
        <Route path="/visited/Inscription" element={<Inscription />} />
        <Route path="/visited/book/:id" element={<BookDetail />} />

        {/* Pages pour les utilisateurs authentifiés */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/catalogue"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserCatalogue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/favorites"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserFavorites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/history"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserHistoriques />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/profile"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/book/:id"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserBookDetails />
            </ProtectedRoute>
          }
        />

        {/* Pages pour les administrateurs et le super-administrateur*/}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminGestionUtilisateurs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/books"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminGestionLivres />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminGestionCategories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/import-books"
          element={
            <ProtectedRoute allowedRoles={["admin", "super_admin"]}>
              <AdminImportBooks />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/visited/Home" replace />} />
      </Routes>
    </>
  );
}

export default App;
