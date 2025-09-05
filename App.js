import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import EvidencePage from './pages/EvidencePage';
import ScoringPage from './pages/ScoringPage';
import AssessmentPage from './pages/AssessmentPage';
import CollaborationPage from './pages/CollaborationPage';
import ReportPage from './pages/ReportPage';
import ReportTemplatesPage from './pages/ReportTemplatesPage';
import ResourcesPage from './pages/ResourcesPage';
import HelpPage from './pages/HelpPage';
import AuthTest from './components/AuthTest';

import OAuthCallback from './components/OAuthCallback';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { BrandingThemeProvider } from './context/BrandingThemeContext';
import { Container } from '@mui/material';


function App() {
  return (
    <AuthProvider>
      <BrandingThemeProvider>
        <Header />
        <Container maxWidth="xl" sx={{ minHeight: 'calc(100vh - 160px)', py: 4 }}>
          <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/auth-test" element={<AuthTest />} />
          <Route path="/auth/callback/:provider" element={<OAuthCallback />} />
          <Route path="/auth/callback" element={<OAuthCallback />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/evidence" element={
            <ProtectedRoute>
              <EvidencePage />
            </ProtectedRoute>
          } />
          <Route path="/scoring" element={
            <ProtectedRoute>
              <ScoringPage />
            </ProtectedRoute>
          } />
          <Route path="/assessment" element={
            <ProtectedRoute>
              <AssessmentPage />
            </ProtectedRoute>
          } />
          <Route path="/collaboration" element={
            <ProtectedRoute>
              <CollaborationPage />
            </ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute>
              <ReportPage />
            </ProtectedRoute>
          } />
          <Route path="/report-templates" element={
            <ProtectedRoute>
              <ReportTemplatesPage />
            </ProtectedRoute>
          } />
          <Route path="/resources" element={
            <ProtectedRoute>
              <ResourcesPage />
            </ProtectedRoute>
          } />

          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
        <Footer />
      </BrandingThemeProvider>
    </AuthProvider>
  );
}

export default App;