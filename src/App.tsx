import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { OwnerDashboard } from '@/pages/owner/OwnerDashboard'
import { Buildings } from '@/pages/owner/Buildings'
import { Tenants } from '@/pages/owner/Tenants'
import { Agreements } from '@/pages/owner/Agreements'
import { Payments as OwnerPayments } from '@/pages/owner/Payments'
import { Reports as OwnerReports } from '@/pages/owner/Reports'
import { TenantDashboard } from '@/pages/tenant/TenantDashboard'
import { BrowseProperties } from '@/pages/tenant/BrowseProperties'
import { MyAgreement } from '@/pages/tenant/MyAgreement'
import { TenantPayments } from '@/pages/tenant/Payments'
import { Receipts } from '@/pages/tenant/Receipts'
import { GovernmentDashboard } from '@/pages/government/GovernmentDashboard'
import { GovernmentProperties } from '@/pages/government/GovernmentProperties'
import { AgreementSearch } from '@/pages/government/AgreementSearch'
import { TransactionMonitor } from '@/pages/government/TransactionMonitor'
import { TaxRules } from '@/pages/government/TaxRules'
import { TaxObligations } from '@/pages/government/TaxObligations'
import { GovernmentReports } from '@/pages/government/Reports'
import { FraudDetection } from '@/pages/government/FraudDetection'
import { AuditLogs } from '@/pages/government/AuditLogs'
import { GovernmentBuildingDetail } from '@/pages/government/GovernmentBuildingDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Owner routes - accessible if user has 'owner' role */}
        <Route path="/owner" element={<ProtectedRoute allowedRoles={['owner']}><OwnerDashboard /></ProtectedRoute>} />
        <Route path="/owner/buildings" element={<ProtectedRoute allowedRoles={['owner']}><Buildings /></ProtectedRoute>} />
        <Route path="/owner/tenants" element={<ProtectedRoute allowedRoles={['owner']}><Tenants /></ProtectedRoute>} />
        <Route path="/owner/agreements" element={<ProtectedRoute allowedRoles={['owner']}><Agreements /></ProtectedRoute>} />
        <Route path="/owner/payments" element={<ProtectedRoute allowedRoles={['owner']}><OwnerPayments /></ProtectedRoute>} />
        <Route path="/owner/reports" element={<ProtectedRoute allowedRoles={['owner']}><OwnerReports /></ProtectedRoute>} />

        {/* Tenant routes - accessible if user has 'tenant' role */}
        <Route path="/tenant" element={<ProtectedRoute allowedRoles={['tenant']}><TenantDashboard /></ProtectedRoute>} />
        <Route path="/tenant/browse" element={<ProtectedRoute allowedRoles={['tenant']}><BrowseProperties /></ProtectedRoute>} />
        <Route path="/tenant/agreement" element={<ProtectedRoute allowedRoles={['tenant']}><MyAgreement /></ProtectedRoute>} />
        <Route path="/tenant/payments" element={<ProtectedRoute allowedRoles={['tenant']}><TenantPayments /></ProtectedRoute>} />
        <Route path="/tenant/receipts" element={<ProtectedRoute allowedRoles={['tenant']}><Receipts /></ProtectedRoute>} />

        {/* Government routes - only accessible with 'government' role */}
        <Route path="/government" element={<ProtectedRoute allowedRoles={['government']}><GovernmentDashboard /></ProtectedRoute>} />
        <Route path="/government/properties/:id" element={<ProtectedRoute allowedRoles={['government']}><GovernmentBuildingDetail /></ProtectedRoute>} />
        <Route path="/government/properties" element={<ProtectedRoute allowedRoles={['government']}><GovernmentProperties /></ProtectedRoute>} />
        <Route path="/government/agreements" element={<ProtectedRoute allowedRoles={['government']}><AgreementSearch /></ProtectedRoute>} />
        <Route path="/government/transactions" element={<ProtectedRoute allowedRoles={['government']}><TransactionMonitor /></ProtectedRoute>} />
        <Route path="/government/tax-rules" element={<ProtectedRoute allowedRoles={['government']}><TaxRules /></ProtectedRoute>} />
        <Route path="/government/tax-obligations" element={<ProtectedRoute allowedRoles={['government']}><TaxObligations /></ProtectedRoute>} />
        <Route path="/government/reports" element={<ProtectedRoute allowedRoles={['government']}><GovernmentReports /></ProtectedRoute>} />
        <Route path="/government/fraud" element={<ProtectedRoute allowedRoles={['government']}><FraudDetection /></ProtectedRoute>} />
        <Route path="/government/audit" element={<ProtectedRoute allowedRoles={['government']}><AuditLogs /></ProtectedRoute>} />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
