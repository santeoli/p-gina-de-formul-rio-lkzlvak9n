import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  CheckCircle2,
  FileText,
  LogOut,
  Menu,
  X,
  PlusCircle,
  ListFilter,
  User as UserIcon,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email
      ? user.email.charAt(0).toUpperCase()
      : 'U'

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/85 backdrop-blur-md shadow-sm border-b border-slate-200/80'
          : 'bg-white/60 backdrop-blur-sm border-b border-slate-100/60',
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center">
            Coleta<span className="text-indigo-600">+</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/submissoes">
                <Button
                  variant="ghost"
                  className="text-slate-600 hover:text-slate-900 text-sm font-medium"
                >
                  <ListFilter className="w-4 h-4 mr-2 text-slate-500" />
                  Minhas Submissões
                </Button>
              </Link>

              <Link to="/formulario">
                <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium rounded-xl shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  <PlusCircle className="w-4 h-4 mr-1.5" />
                  Preencher Formulário
                </Button>
              </Link>

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full p-0 ring-2 ring-indigo-500/20 hover:ring-indigo-500/40 transition"
                  >
                    <Avatar className="h-9 w-9 bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-semibold">
                      <AvatarFallback className="bg-indigo-600 text-white">
                        {userInitial}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-slate-900">
                        {user?.name || 'Usuário'}
                      </p>
                      <p className="text-xs leading-none text-slate-500 truncate">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/formulario" className="cursor-pointer flex items-center">
                      <PlusCircle className="w-4 h-4 mr-2 text-indigo-600" />
                      <span>Novo Formulário</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/submissoes" className="cursor-pointer flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-indigo-600" />
                      <span>Minhas Submissões</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    <span>Sair</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="outline"
                  className="border-slate-200 hover:border-slate-300 text-slate-700 font-medium rounded-xl"
                >
                  Entrar
                </Button>
              </Link>
              <Link to="/formulario">
                <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium rounded-xl shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Preencher Formulário
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
            className="text-slate-700 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-3 animate-slide-down shadow-lg">
          {isAuthenticated ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-100">
                <Avatar className="h-10 w-10 bg-indigo-600 text-white">
                  <AvatarFallback className="bg-indigo-600 text-white font-bold">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
                <div className="overflow-hidden">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {user?.name || 'Usuário'}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <Link to="/formulario">
                  <Button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium rounded-xl">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Preencher Formulário
                  </Button>
                </Link>
                <Link to="/submissoes">
                  <Button variant="outline" className="w-full justify-start rounded-xl">
                    <ListFilter className="w-4 h-4 mr-2 text-indigo-600" />
                    Minhas Submissões
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair da Conta
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col space-y-2.5 pt-2">
              <Link to="/login">
                <Button variant="outline" className="w-full rounded-xl">
                  <UserIcon className="w-4 h-4 mr-2 text-slate-500" />
                  Entrar
                </Button>
              </Link>
              <Link to="/formulario">
                <Button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl shadow-md">
                  Preencher Formulário
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
