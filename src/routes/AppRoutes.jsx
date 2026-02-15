/**
 * FILE OVERVIEW
 * -------------
 * Central route configuration for the React SPA.
 *
 * RESPONSIBILITIES:
 * - Map URL paths to page components.
 * - Decide which layout wraps each page:
 *   - `MainLayout` for public-facing pages (Home, Search, Info, Proposals).
 *   - `DashboardLayout` for authenticated areas (Hosting, Bookings, Profile, Space creation/edit).
 * - Protect private routes using `PrivateRoute`, which checks AuthContext.
 *
 * If you want to see "what pages exist" or "which path shows which screen",
 * this is the file to read first on the frontend.
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "./PrivateRoute";

// Pages
import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import SpaceDetails from "../pages/Space/SpaceDetails";
import CreateSpace from "../pages/Space/CreateSpace";
import EditSpace from "../pages/Space/EditSpace";
import MyBookings from "../pages/Booking/MyBookings";
import HostBookings from "../pages/Booking/HostBookings";
import Profile from "../pages/Profile/Profile";
import Search from "../pages/Search/Search";
import Hosting from "../pages/Hosting/Hosting";
import Proposals from "../pages/Proposals/Proposals";
import NotFound from "../pages/NotFound";
import Info from "../pages/Info/Info";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />
      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />
      <Route
        path="/register"
        element={
          <MainLayout>
            <Register />
          </MainLayout>
        }
      />
      <Route
        path="/search"
        element={
          <MainLayout>
            <Search />
          </MainLayout>
        }
      />
      <Route
        path="/info"
        element={
          <MainLayout>
            <Info />
          </MainLayout>
        }
      />
      <Route
        path="/spaces/:_id"
        element={
          <MainLayout>
            <SpaceDetails />
          </MainLayout>
        }
      />
      <Route
        path="/proposals"
        element={
          <MainLayout>
            <Proposals />
          </MainLayout>
        }
      />

      {/* Private Routes */}
      <Route
        path="/bookings"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <MyBookings />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/host-bookings"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <HostBookings />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/hosting"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <Hosting />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/spaces/create"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <CreateSpace />
            </DashboardLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/spaces/:id/edit"
        element={
          <PrivateRoute>
            <DashboardLayout>
              <EditSpace />
            </DashboardLayout>
          </PrivateRoute>
        }
      />

      {/* 404 Route */}
      <Route
        path="*"
        element={
          <MainLayout>
            <NotFound />
          </MainLayout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
