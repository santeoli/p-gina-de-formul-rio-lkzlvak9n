import React, { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, Loader2, CheckCircle2, ArrowRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { extractFieldErrors, getErrorMessage } from '@/lib/pocketbase/errors'

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const { login, signup, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()

  const from = (location.state as { from?: string })?.from || '/formulario'

  // If already logged in, redirect
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  const validate = (): boolean => {
    const errors: Record<string, string> = {}
    if (isSignUp && !name.trim()) {
      errors.name = 'Nome é obrigatório.'
    }
    if (!email.trim()) {
      errors.email = 'E-mail é obrigatório.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Insira um e-mail válido.'
    }
    if (!password) {
      errors.password = 'Senha é obrigatória.'
    } else if (password.length < 8) {
      errors.password = 'A senha deve conter no mínimo 8 caracteres.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setFieldErrors({})

    try {
      if (isSignUp) {
        await signup(name, email, password)
        toast({
          title: 'Conta criada com sucesso!',
          description: 'Bem-vindo ao Coleta+. Você já está autenticado.',
        })
      } else {
        await login(email, password)
        toast({
          title: 'Login efetuado com sucesso!',
          description: 'Bem-vindo de volta ao Coleta+.',
        })
      }
      navigate(from, { replace: true })
    } catch (err: unknown) {
      const extracted = extractFieldErrors(err)
      if (Object.keys(extracted).length > 0) {
        setFieldErrors(extracted)
      }

      if (isSignUp) {
        toast({
          variant: 'destructive',
          title: 'Erro ao criar conta',
          description: getErrorMessage(err) || 'Verifique os dados informados.',
        })
      } else {
        toast({
          variant: 'destructive',
          title: 'Falha no login',
          description: 'E-mail ou senha inválidos.',
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignUp(!isSignUp)
    setFieldErrors({})
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center py-8">
      <div className="w-full max-w-md animate-fade-in-up">
        {/* Logo Card Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group mb-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Coleta<span className="text-indigo-600">+</span>
            </span>
          </Link>
          <p className="text-sm text-slate-600">
            Acesse sua conta para gerenciar formulários e submissões
          </p>
        </div>

        <Card className="rounded-2xl border-slate-200/90 shadow-xl shadow-slate-200/50 bg-white">
          <CardHeader className="space-y-1.5 pb-6">
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 text-center">
              {isSignUp ? 'Criar minha conta' : 'Entrar na sua conta'}
            </CardTitle>
            <CardDescription className="text-center text-slate-500">
              {isSignUp
                ? 'Preencha os dados abaixo para iniciar sua experiência'
                : 'Insira suas credenciais cadastradas'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name (Only in Sign Up) */}
              {isSignUp && (
                <div className="space-y-1.5 animate-fade-in">
                  <Label htmlFor="name" className="text-sm font-medium text-slate-700">
                    Nome Completo
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Ex: Matheus Silva"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: '' })
                      }}
                      className={`pl-10 rounded-xl h-11 ${
                        fieldErrors.name
                          ? 'border-red-500 focus-visible:ring-red-400'
                          : 'border-slate-200'
                      }`}
                    />
                  </div>
                  {fieldErrors.name && (
                    <p className="text-xs text-red-500 font-medium">{fieldErrors.name}</p>
                  )}
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                  E-mail
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu.email@exemplo.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' })
                    }}
                    className={`pl-10 rounded-xl h-11 ${
                      fieldErrors.email
                        ? 'border-red-500 focus-visible:ring-red-400'
                        : 'border-slate-200'
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-xs text-red-500 font-medium">{fieldErrors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                  Senha
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mínimo de 8 caracteres"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (fieldErrors.password) setFieldErrors({ ...fieldErrors, password: '' })
                    }}
                    className={`pl-10 pr-10 rounded-xl h-11 ${
                      fieldErrors.password
                        ? 'border-red-500 focus-visible:ring-red-400'
                        : 'border-slate-200'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 focus:outline-none"
                    aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-xs text-red-500 font-medium">{fieldErrors.password}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 mt-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {isSignUp ? 'Criando conta...' : 'Entrando...'}
                  </>
                ) : (
                  <>
                    {isSignUp ? 'Criar conta' : 'Entrar'}
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col items-center justify-center pt-2 pb-6 border-t border-slate-100 text-sm text-slate-600">
            {isSignUp ? (
              <p>
                Já tem uma conta?{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-indigo-600 font-semibold hover:underline focus:outline-none"
                >
                  Entrar
                </button>
              </p>
            ) : (
              <p>
                Ainda não tem conta?{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-indigo-600 font-semibold hover:underline focus:outline-none"
                >
                  Criar conta
                </button>
              </p>
            )}
          </CardFooter>
        </Card>

        {/* Demo credentials hint */}
        <div className="mt-4 p-3 bg-indigo-50/60 rounded-xl border border-indigo-100/80 text-xs text-slate-600 text-center">
          <p className="font-semibold text-indigo-900 mb-0.5">Conta demo pré-configurada:</p>
          <p>
            Email: <span className="font-mono text-indigo-700">santmatheusilv@gmail.com</span> |
            Senha: <span className="font-mono text-indigo-700">Skip@Pass</span>
          </p>
        </div>
      </div>
    </div>
  )
}
