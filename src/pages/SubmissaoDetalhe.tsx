import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Trash2,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle2,
  ShieldCheck,
  User,
  Sliders,
  Building,
  Loader2,
  MessageSquare,
  AlertTriangle,
} from 'lucide-react'
import { getSubmissionById, deleteSubmission, getFileUrl } from '@/services/submissions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useToast } from '@/hooks/use-toast'
import type { FormSubmission } from '@/types'

export default function SubmissaoDetalhe() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [submission, setSubmission] = useState<FormSubmission | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!id) return
    const fetchDetail = async () => {
      try {
        const data = await getSubmissionById(id)
        setSubmission(data)
      } catch (err) {
        toast({
          variant: 'destructive',
          title: 'Submissão não encontrada',
          description: 'Não foi possível carregar os detalhes deste registro.',
        })
        navigate('/submissoes')
      } finally {
        setLoading(false)
      }
    }
    fetchDetail()
  }, [id, navigate, toast])

  const handleDelete = async () => {
    if (!id) return
    setDeleting(true)
    try {
      await deleteSubmission(id)
      toast({
        title: 'Submissão excluída',
        description: 'O registro foi removido com sucesso.',
      })
      navigate('/submissoes')
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Erro ao excluir',
        description: 'Não foi possível remover a submissão.',
      })
      setDeleting(false)
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return '—'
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

  const formatBirthDate = (dateString?: string) => {
    if (!dateString) return '—'
    try {
      const raw = dateString.split('T')[0].split(' ')[0]
      const [year, month, day] = raw.split('-')
      if (year && month && day) {
        return `${day}/${month}/${year}`
      }
      return raw
    } catch {
      return dateString
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-3">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Carregando detalhes da submissão...</p>
      </div>
    )
  }

  if (!submission) {
    return null
  }

  const photoUrl = submission.photo
    ? getFileUrl('form_submissions', submission.id, submission.photo)
    : null

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      {/* Top bar navigation & Actions */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <Link
          to="/submissoes"
          className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para Submissões
        </Link>

        {/* Delete button with confirmation modal */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-300 rounded-xl"
            >
              <Trash2 className="w-4 h-4 mr-1.5" />
              Excluir Submissão
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                Confirmar Exclusão
              </AlertDialogTitle>
              <AlertDialogDescription>
                Tem certeza que deseja excluir esta submissão de{' '}
                <strong className="text-slate-900">{submission.full_name}</strong>? Esta ação é
                irreversível.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl">Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                disabled={deleting}
                className="bg-red-600 hover:bg-red-700 text-white rounded-xl"
              >
                {deleting ? 'Excluindo...' : 'Sim, excluir'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Hero Profile Detail Card */}
      <Card className="rounded-3xl border-slate-200/90 shadow-md bg-white overflow-hidden">
        <div className="h-3 bg-gradient-to-r from-indigo-600 to-violet-600" />
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-5">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={submission.full_name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-indigo-100 shadow-md"
                />
              ) : (
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-600 text-white flex items-center justify-center font-bold text-3xl shadow-md">
                  {submission.full_name?.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {submission.full_name}
                  </h1>
                  <Badge
                    variant="outline"
                    className="bg-emerald-50 text-emerald-700 border-emerald-200"
                  >
                    Enviado
                  </Badge>
                </div>
                <p className="text-slate-500 text-sm flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-slate-400" />
                  {submission.email}
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  Submetido em {formatDate(submission.created)}
                </p>
              </div>
            </div>

            {/* Star Rating Badge */}
            <div className="flex flex-col items-start sm:items-end bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Satisfação
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      (submission.rating || 0) >= s
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Grouped Details */}
          <div className="pt-8 space-y-8">
            {/* Section 1: Dados Pessoais */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-2">
                <User className="w-4 h-4" />
                Dados Pessoais
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50/75 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Nome Completo</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {submission.full_name}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Data de Nascimento</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {formatBirthDate(submission.date_of_birth)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Gênero</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {submission.gender || 'Não informado'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Telefone</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 font-mono">
                    {submission.phone || '—'}
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Endereço */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Endereço
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-slate-50/75 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 font-medium">CEP</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 font-mono">
                    {submission.cep}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Rua / Logradouro</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{submission.street}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Número</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{submission.number}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Complemento</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {submission.complement || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Bairro</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {submission.neighborhood}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Cidade / Estado</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {submission.city} - {submission.state}
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Preferências & Feedback */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                Preferências & Feedback
              </h2>
              <div className="p-4 bg-slate-50/75 rounded-2xl border border-slate-100 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 font-medium mb-1.5">Áreas de Interesse</p>
                    <div className="flex flex-wrap gap-1.5">
                      {submission.interests && submission.interests.length > 0 ? (
                        submission.interests.map((int) => (
                          <Badge
                            key={int}
                            className="bg-indigo-600 text-white hover:bg-indigo-700 text-xs px-2.5 py-0.5 rounded-lg"
                          >
                            {int}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-slate-400">Nenhum selecionado</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Formato de Contato Preferido
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">
                      {submission.contact_preference}
                    </p>
                  </div>
                </div>

                {submission.feedback && (
                  <div className="pt-3 border-t border-slate-200/80">
                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                      Feedback do Respondente
                    </p>
                    <p className="text-sm text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 leading-relaxed italic">
                      "{submission.feedback}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Section 4: Consentimento */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>
                Consentimento aos Termos de Uso e Política de Privacidade confirmado no envio.
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
