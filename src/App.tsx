import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'

// Pages
import Index from './pages/Index'
import Login from './pages/Login'
import Formulario from './pages/Formulario'
import Submissoes from './pages/Submissoes'
import SubmissaoDetalhe from './pages/SubmissaoDetalhe'
import NotFound from './pages/NotFound'

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route element={<Layout />}>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route
              path="/formulario"
              element={
                <ProtectedRoute>
                  <Formulario />
                </ProtectedRoute>
              }
            />
            <Route
              path="/submissoes"
              element={
                <ProtectedRoute>
                  <Submissoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/submissoes/:id"
              element={
                <ProtectedRoute>
                  <SubmissaoDetalhe />
                </ProtectedRoute>
              }
            />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
