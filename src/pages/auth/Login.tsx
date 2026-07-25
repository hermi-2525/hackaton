import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { mockUsers } from '@/lib/mockData'
import { Building2, Eye, EyeOff, Shield, Lock, Mail } from 'lucide-react'

// Hardcoded government credentials
const GOV_CREDENTIALS = {
  email: 'admin@rentflow.gov',
  password: 'Gov@RentFlow2026',
}

// Hardcoded owner credentials
const OWNER_CREDENTIALS = {
  email: 'abebe@example.com',
  password: 'Owner@123',
}

// Hardcoded tenant credentials
const TENANT_CREDENTIALS = {
  email: 'xyz@example.com',
  password: 'Tenant@123',
}

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [showCredentials, setShowCredentials] = useState(false)
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Check government credentials first (hardcoded)
    if (email === GOV_CREDENTIALS.email && password === GOV_CREDENTIALS.password) {
      const govUser = mockUsers.find((u) => u.id === 'usr-003')
      if (govUser) {
        login(govUser, 'mock-token-gov')
        navigate('/government')
        return
      }
    }

    // Check owner credentials
    if (email === OWNER_CREDENTIALS.email && password === OWNER_CREDENTIALS.password) {
      const ownerUser = mockUsers.find((u) => u.id === 'usr-001')
      if (ownerUser) {
        login(ownerUser, 'mock-token-owner')
        navigate('/owner')
        return
      }
    }

    // Check tenant credentials
    if (email === TENANT_CREDENTIALS.email && password === TENANT_CREDENTIALS.password) {
      const tenantUser = mockUsers.find((u) => u.id === 'usr-002')
      if (tenantUser) {
        login(tenantUser, 'mock-token-tenant')
        navigate('/tenant')
        return
      }
    }

    // Fallback: check mock users by email only (for quick login buttons)
    const user = mockUsers.find((u) => u.email === email)
    if (user) {
      login(user, 'mock-token-' + user.id)
      navigate(`/${user.activeRole}`)
    } else {
      setError('Invalid email or password')
    }
  }

  const quickLogin = (role: string) => {
    const user = mockUsers.find((u) => u.roles.includes(role as 'tenant' | 'owner' | 'government'))
    if (user) {
      login(user, 'mock-token-' + user.id)
      navigate(`/${user.activeRole}`)
    }
  }

  const quickLoginDualRole = () => {
    const user = mockUsers.find((u) => u.id === 'usr-002')
    if (user) {
      login(user, 'mock-token-' + user.id)
      navigate(`/${user.activeRole}`)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left - Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-12">
        <div className="mx-auto w-full max-w-sm">
          <div className="flex items-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-white">
              RF
            </div>
            <span className="text-xl font-bold">RentFlow</span>
          </div>

          <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2.5 pr-10 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/register" className="text-sm text-primary hover:underline">
              Create an account
            </Link>
          </div>

          {/* Demo Credentials */}
          <div className="mt-8 border-t pt-6">
            <button
              onClick={() => setShowCredentials(!showCredentials)}
              className="w-full flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <Lock className="h-3.5 w-3.5" />
              {showCredentials ? 'Hide' : 'Show'} Demo Credentials
            </button>

            {showCredentials && (
              <div className="space-y-3 mb-4">
                {/* Government */}
                <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-indigo-600" />
                    <span className="text-xs font-semibold text-indigo-700">Government Account</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-indigo-500" />
                      <code className="font-mono text-indigo-700">{GOV_CREDENTIALS.email}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-3 w-3 text-indigo-500" />
                      <code className="font-mono text-indigo-700">{GOV_CREDENTIALS.password}</code>
                    </div>
                  </div>
                </div>

                {/* Owner */}
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 w-4 text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">Owner Account</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-blue-500" />
                      <code className="font-mono text-blue-700">{OWNER_CREDENTIALS.email}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-3 w-3 text-blue-500" />
                      <code className="font-mono text-blue-700">{OWNER_CREDENTIALS.password}</code>
                    </div>
                  </div>
                </div>

                {/* Tenant */}
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-emerald-700">Tenant Account (Dual Role)</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-emerald-500" />
                      <code className="font-mono text-emerald-700">{TENANT_CREDENTIALS.email}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-3 w-3 text-emerald-500" />
                      <code className="font-mono text-emerald-700">{TENANT_CREDENTIALS.password}</code>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <p className="text-xs text-muted-foreground text-center mb-3">Quick login (Demo)</p>
            <div className="flex gap-2 mb-2">
              <button
                onClick={() => quickLogin('owner')}
                className="flex-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50 transition-colors"
              >
                Owner
              </button>
              <button
                onClick={() => quickLogin('tenant')}
                className="flex-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50 transition-colors"
              >
                Tenant
              </button>
              <button
                onClick={() => quickLogin('government')}
                className="flex-1 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50 transition-colors bg-indigo-50"
              >
                <Shield className="h-3 w-3 inline mr-1" />
                Gov
              </button>
            </div>
            <button
              onClick={quickLoginDualRole}
              className="w-full rounded-lg border-2 border-dashed border-primary/30 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/5 transition-colors"
            >
              Try Dual Role (Owner + Tenant)
            </button>
          </div>
        </div>
      </div>

      {/* Right - Hero */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary to-blue-800 items-center justify-center p-12">
        <div className="text-center text-white">
          <Building2 className="h-16 w-16 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">RentFlow</h2>
          <p className="text-lg text-blue-100 max-w-md">
            Rental property management and government tax reporting platform
          </p>
          <div className="grid grid-cols-3 gap-6 mt-10 max-w-lg mx-auto">
            <div className="text-center">
              <p className="text-2xl font-bold">12,450</p>
              <p className="text-sm text-blue-200">Properties</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">34,820</p>
              <p className="text-sm text-blue-200">Agreements</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">89,200</p>
              <p className="text-sm text-blue-200">Transactions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
