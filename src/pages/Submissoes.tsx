import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FileText,
  PlusCircle,
  Calendar,
  MapPin,
  Star,
  ChevronRight,
  Inbox,
  Loader2,
  RefreshCw,
  Search,
  CheckCircle2,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { getSubmissions, getFileUrl } from '@/services/submissions'
import { useRealtime } from '@/hooks/use-realtime'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import type { FormSubmission } from '@/types'

export default function Submissoes() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState<FormSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [searchFilter, setSearchFilter] = useState('')

  const loadData = useCallback(async () => {
    try {
      const data = await getSubmissions()
      setSubmissions(data)
    } catch (err) {
      console.error('Erro ao buscar submissões:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  // Realtime updates on form_submissions
  useRealtime<FormSubmission>('form_submissions', (_payload) => {
    // Whenever an event occurs (create/update/delete), refresh list
    loadData()
  })

  // Filtered list
  const filteredSubmissions = submissions.filter((sub) => {
    const q = searchFilter.toLowerCase()
    return (
      sub.full_name?.toLowerCase().includes(q) ||
      sub.email?.toLowerCase().includes(q) ||
      sub.city?.toLowerCase().includes(q) ||
      sub.state?.toLowerCase().includes(q) ||
      sub.interests?.some((i) => i.toLowerCase().includes(q))
    )
  })

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date)
    } catch {
      return dateString
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <FileText className="w-8 h-8 text-indigo-600" />
            Minhas Submissões
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Gerencie e visualize todas as respostas submetidas na plataforma
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            disabled={loading}
            className="rounded-xl border-slate-200 text-slate-600 hover:text-slate-900"
          >
            <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
            Atualizar
          </Button>

          <Link to="/formulario">
            <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium rounded-xl shadow-md shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]">
              <PlusCircle className="w-4 h-4 mr-2" />
              Novo Formulário
            </Button>
          </Link>
        </div>
      </div>

      {/* Search Bar & Stats */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Buscar por nome, cidade, e-mail ou interesse..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="pl-10 h-10 rounded-xl bg-white border-slate-200"
          />
        </div>

        <div className="text-xs text-slate-600 font-medium">
          Total de registros:{' '}
          <span className="font-bold text-slate-900">{filteredSubmissions.length}</span>
        </div>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-3" />
          <p className="text-sm font-medium text-slate-600">Carregando submissões...</p>
        </div>
      ) : filteredSubmissions.length === 0 ? (
        /* Empty State */
        <Card className="rounded-3xl border-slate-200/90 shadow-sm bg-white p-12 text-center">
          <CardContent className="flex flex-col items-center justify-center space-y-4 max-w-md mx-auto">
            <div className="w-20 h-20 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
              <Inbox className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">Nenhuma submissão ainda</h3>
              <p className="text-sm text-slate-600">
                {searchFilter
                  ? 'Nenhum resultado corresponde à sua busca.'
                  : 'Você ainda não enviou nenhum formulário. Preencha seu primeiro formulário agora mesmo!'}
              </p>
            </div>
            <Link to="/formulario" className="pt-2">
              <Button className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-md">
                <PlusCircle className="w-4 h-4 mr-2" />
                Preencher Formulário
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        /* Submissions Table (Desktop) / Cards (Mobile) */
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/75 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Respondente</th>
                  <th className="py-4 px-6">Localização</th>
                  <th className="py-4 px-6">Interesses</th>
                  <th className="py-4 px-6">Avaliação</th>
                  <th className="py-4 px-6">Data de Envio</th>
                  <th className="py-4 px-6 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredSubmissions.map((sub) => {
                  const photoUrl = sub.photo
                    ? getFileUrl('form_submissions', sub.id, sub.photo)
                    : null
                  const initial = sub.full_name?.charAt(0).toUpperCase() || 'U'

                  return (
                    <tr
                      key={sub.id}
                      onClick={() => navigate(`/submissoes/${sub.id}`)}
                      className="hover:bg-indigo-50/40 cursor-pointer transition-colors group"
                    >
                      {/* Respondent */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 rounded-xl border border-slate-200 bg-gradient-to-tr from-indigo-100 to-violet-100">
                            {photoUrl ? (
                              <AvatarImage
                                src={photoUrl}
                                alt={sub.full_name}
                                className="object-cover"
                              />
                            ) : null}
                            <AvatarFallback className="font-bold text-indigo-700 bg-indigo-50 rounded-xl">
                              {initial}
                            </AvatarFallback>
                          </Avatar>
                          <div className="overflow-hidden">
                            <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                              {sub.full_name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">{sub.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1.5 text-slate-700 text-xs">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span>{sub.city ? `${sub.city} - ${sub.state}` : 'Não informado'}</span>
                        </div>
                      </td>

                      {/* Interests */}
                      <td className="py-4 px-6">
                        <div className="flex flex-wrap gap-1 max-w-[220px]">
                          {sub.interests && sub.interests.length > 0 ? (
                            sub.interests.map((int) => (
                              <Badge
                                key={int}
                                variant="secondary"
                                className="text-[11px] px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-medium"
                              >
                                {int}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">—</span>
                          )}
                        </div>
                      </td>

                      {/* Rating */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-4 h-4 ${
                                (sub.rating || 0) >= s
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-6 text-xs text-slate-500 font-mono">
                        {formatDate(sub.created)}
                      </td>

                      {/* Action Arrow */}
                      <td className="py-4 px-6 text-right">
                        <span className="inline-flex items-center text-xs font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform">
                          Ver Detalhes
                          <ChevronRight className="w-4 h-4 ml-0.5" />
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-4">
            {filteredSubmissions.map((sub) => {
              const photoUrl = sub.photo ? getFileUrl('form_submissions', sub.id, sub.photo) : null
              const initial = sub.full_name?.charAt(0).toUpperCase() || 'U'

              return (
                <Card
                  key={sub.id}
                  onClick={() => navigate(`/submissoes/${sub.id}`)}
                  className="rounded-2xl border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all bg-white"
                >
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 rounded-xl border border-slate-200 bg-indigo-50">
                        {photoUrl ? (
                          <AvatarImage
                            src={photoUrl}
                            alt={sub.full_name}
                            className="object-cover"
                          />
                        ) : null}
                        <AvatarFallback className="font-bold text-indigo-700 bg-indigo-50 rounded-xl">
                          {initial}
                        </AvatarFallback>
                      </Avatar>
                      <div className="overflow-hidden flex-1">
                        <p className="font-bold text-slate-900 truncate">{sub.full_name}</p>
                        <p className="text-xs text-slate-500 truncate">{sub.email}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {sub.city ? `${sub.city} - ${sub.state}` : '—'}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(sub.created)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                (sub.rating || 0) >= s
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-indigo-600 font-semibold flex items-center">
                          Ver <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
