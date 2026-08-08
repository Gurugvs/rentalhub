import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/public/Home';
import Properties from './pages/public/Properties';
import PropertyDetails from './pages/public/PropertyDetails';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import VerifyOtp from './pages/public/VerifyOtp';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';

import ClientDashboard from './pages/client/ClientDashboard';
import MyProfile from './pages/client/MyProfile';
import Favorites from './pages/client/Favorites';
import MyEnquiries from './pages/client/MyEnquiries';

import OwnerDashboard from './pages/owner/OwnerDashboard';
import MyProperties from './pages/owner/MyProperties';
import AddProperty from './pages/owner/AddProperty';
import EditProperty from './pages/owner/EditProperty';
import Enquiries from './pages/owner/Enquiries';
import OwnerProfile from './pages/owner/OwnerProfile';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageClients from './pages/admin/ManageClients';
import ManageOwners from './pages/admin/ManageOwners';
import ManageProperties from './pages/admin/ManageProperties';
import PendingProperties from './pages/admin/PendingProperties';
import ManageEnquiries from './pages/admin/ManageEnquiries';

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/properties' element={<Properties />} />
        <Route path='/properties/:id' element={<PropertyDetails />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/verify-otp' element={<VerifyOtp />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />

        <Route path='/client/dashboard' element={<ProtectedRoute roles={['client']}><ClientDashboard /></ProtectedRoute>} />
        <Route path='/client/profile' element={<ProtectedRoute roles={['client']}><MyProfile /></ProtectedRoute>} />
        <Route path='/client/favorites' element={<ProtectedRoute roles={['client']}><Favorites /></ProtectedRoute>} />
        <Route path='/client/enquiries' element={<ProtectedRoute roles={['client']}><MyEnquiries /></ProtectedRoute>} />

        <Route path='/owner/dashboard' element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} />
        <Route path='/owner/properties' element={<ProtectedRoute roles={['owner']}><MyProperties /></ProtectedRoute>} />
        <Route path='/owner/properties/new' element={<ProtectedRoute roles={['owner']}><AddProperty /></ProtectedRoute>} />
        <Route path='/owner/properties/:id/edit' element={<ProtectedRoute roles={['owner']}><EditProperty /></ProtectedRoute>} />
        <Route path='/owner/enquiries' element={<ProtectedRoute roles={['owner']}><Enquiries /></ProtectedRoute>} />
        <Route path='/owner/profile' element={<ProtectedRoute roles={['owner']}><OwnerProfile /></ProtectedRoute>} />

        <Route path='/admin/dashboard' element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path='/admin/users' element={<ProtectedRoute roles={['admin']}><ManageUsers /></ProtectedRoute>} />
        <Route path='/admin/clients' element={<ProtectedRoute roles={['admin']}><ManageClients /></ProtectedRoute>} />
        <Route path='/admin/owners' element={<ProtectedRoute roles={['admin']}><ManageOwners /></ProtectedRoute>} />
        <Route path='/admin/properties' element={<ProtectedRoute roles={['admin']}><ManageProperties /></ProtectedRoute>} />
        <Route path='/admin/properties/pending' element={<ProtectedRoute roles={['admin']}><PendingProperties /></ProtectedRoute>} />
        <Route path='/admin/enquiries' element={<ProtectedRoute roles={['admin']}><ManageEnquiries /></ProtectedRoute>} />

        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </MainLayout>
  );
}
