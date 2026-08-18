import React from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  MapPin,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  UserCheck,
  Send,
  Eye,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'

export default function Index() {
  const { isAuthenticated } = useAuth()

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center text-center py-12 md:py-20 overflow-hidden">
        {/* Soft Radial Blobs Mesh Background */}
        <div
          className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-indigo-400/20 via-violet-300/20 to-pink-300/15 blur-3xl rounded-full animate-float" />
          <div className="absolute top-1/3 -left-32 w-80 h-80 bg-indigo-300/15 blur-3xl rounded-full" />
          <div className="absolute top-1/2 -right-32 w-80 h-80 bg-violet-400/15 blur-3xl rounded-full" />
          {/* Subtle Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-medium mb-6 shadow-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Plataforma inteligente de coleta de respostas</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6">
          Colete{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
              dados
            </span>
            <span className="absolute left-0 right-0 -bottom-1 h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
          </span>
          , não complexidade
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Um formulário moderno, rápido e seguro para você e sua equipe. Validação em tempo real,
          upload de arquivos e acompanhamento das respostas.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md mx-auto">
          <Link to={isAuthenticated ? '/formulario' : '/login'} className="w-full sm:w-auto">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base px-8 py-6 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Preencher Formulário
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="lg"
            onClick={() => scrollToSection('como-funciona')}
            className="w-full sm:w-auto text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 font-semibold text-base px-6 py-6 rounded-xl transition-all"
          >
            Conhecer o processo
          </Button>
        </div>

        {/* Feature Highlights Pills */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-3 gap-6 text-slate-600 text-sm max-w-2xl">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>ViaCEP Integrado</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Multi-etapas Fluido</span>
          </div>
          <div className="flex items-center justify-center gap-2 col-span-2 sm:col-span-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Atualização em Realtime</span>
          </div>
        </div>
      </section>

      {/* Steps Section: "Como funciona" */}
      <section id="como-funciona" className="scroll-mt-28 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Fluxo descomplicado
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Como funciona o Coleta+
          </p>
          <p className="text-slate-600 text-base">
            Uma jornada pensada para simplificar sua coleta de informações em menos de 3 minutos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="group relative bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  1
                </span>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
                  <UserCheck className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Crie sua conta</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Acesso rápido e protegido por autenticação. Seus dados e submissões ficam vinculados
                ao seu perfil seguro.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-indigo-600 flex items-center gap-1">
              <span>Passo inicial</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="group relative bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  2
                </span>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-600 flex items-center justify-center">
                  <Send className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Preencha o formulário</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                4 etapas claras: dados pessoais, busca inteligente de endereço por CEP, preferências
                e upload de foto.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-violet-600 flex items-center gap-1">
              <span>Experiência guiada</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="group relative bg-white rounded-2xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  3
                </span>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Acompanhe as respostas</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Painel com tabela em tempo real, visualização completa e opções de gerenciamento das
                suas submissões.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <span>Resultados imediatos</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section: "Principais recursos" */}
      <section className="space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Por que escolher o Coleta+
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Principais Recursos
          </p>
          <p className="text-slate-600 text-base">
            Tecnologia de ponta para garantir confiabilidade e agilidade em cada clique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <Card className="rounded-2xl border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
            <CardContent className="p-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Validação em tempo real</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Feedback instantâneo campo a campo. Erros são apontados antes do envio para garantir
                submissões 100% corretas.
              </p>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card className="rounded-2xl border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
            <CardContent className="p-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center shadow-inner">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Endereço automático</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Preencha o CEP e o endereço vem sozinho através da integração com ViaCEP. Menos
                digitação e zero erros de rua.
              </p>
            </CardContent>
          </Card>

          {/* Card 3 */}
          <Card className="rounded-2xl border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
            <CardContent className="p-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Acompanhamento fácil</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Suas respostas ficam salvas no seu painel com atualização em tempo real,
                visualização detalhada e filtros.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-700 text-white p-8 sm:p-14 shadow-2xl shadow-indigo-500/20">
        <div
          className="absolute -right-16 -bottom-16 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-16 -top-16 w-80 h-80 bg-violet-400/10 rounded-full blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Pronto para começar?
          </h2>
          <p className="text-indigo-100 text-base sm:text-lg leading-relaxed">
            Experimente agora a facilidade de preencher um formulário otimizado para alta
            performance e segurança.
          </p>
          <div className="pt-2">
            <Link to="/login">
              <Button
                size="lg"
                className="bg-white text-indigo-700 hover:bg-indigo-50 font-bold px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                Criar minha conta
                <ArrowRight className="w-5 h-5 ml-2 text-indigo-600" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
