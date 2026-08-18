import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User,
  MapPin,
  Sliders,
  CheckSquare,
  Search,
  Loader2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Upload,
  X,
  Star,
  Sparkles,
  Info,
  Calendar,
  Phone,
  Building,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { fetchAddressByCep } from '@/services/viacep'
import { createSubmission } from '@/services/submissions'
import { extractFieldErrors, getErrorMessage } from '@/lib/pocketbase/errors'
import type { FormSubmissionInput } from '@/types'

const INTEREST_OPTIONS = ['Tecnologia', 'Design', 'Marketing', 'Finanças', 'Educação', 'Saúde']

export default function Formulario() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSearchingCep, setIsSearchingCep] = useState(false)
  const [addressLocked, setAddressLocked] = useState(false)

  // Form State
  const [formData, setFormData] = useState<FormSubmissionInput>({
    full_name: user?.name || '',
    email: user?.email || '',
    date_of_birth: '',
    gender: 'Masculino',
    phone: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    interests: [],
    contact_preference: 'WhatsApp',
    rating: 5,
    feedback: '',
    photo: null,
    consent: false,
  })

  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [hoverRating, setHoverRating] = useState<number | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showConfettiRipple, setShowConfettiRipple] = useState(false)

  // Sync email from auth user if available
  useEffect(() => {
    if (user?.email && !formData.email) {
      setFormData((prev) => ({
        ...prev,
        email: user.email,
        full_name: prev.full_name || user.name || '',
      }))
    }
  }, [user])

  // Formatting helpers
  const maskPhone = (value: string) => {
    const clean = value.replace(/\D/g, '').slice(0, 11)
    if (clean.length <= 2) return clean
    if (clean.length <= 7) return `(${clean.slice(0, 2)}) ${clean.slice(2)}`
    return `(${clean.slice(0, 2)}) ${clean.slice(2, 7)}-${clean.slice(7, 11)}`
  }

  const maskCep = (value: string) => {
    const clean = value.replace(/\D/g, '').slice(0, 8)
    if (clean.length <= 5) return clean
    return `${clean.slice(0, 5)}-${clean.slice(5, 8)}`
  }

  // Address lookup via ViaCEP
  const handleLookupCep = async (cepToLookup?: string) => {
    const target = (cepToLookup || formData.cep).replace(/\D/g, '')
    if (target.length !== 8) {
      toast({
        variant: 'destructive',
        title: 'CEP incompleto',
        description: 'Digite os 8 dígitos do CEP para buscar o endereço.',
      })
      return
    }

    setIsSearchingCep(true)
    try {
      const address = await fetchAddressByCep(target)
      setFormData((prev) => ({
        ...prev,
        street: address.logradouro || '',
        neighborhood: address.bairro || '',
        city: address.localidade || '',
        state: address.uf || '',
        complement: address.complemento || prev.complement,
      }))
      setAddressLocked(true)
      setErrors((prev) => {
        const next = { ...prev }
        delete next.cep
        delete next.street
        delete next.neighborhood
        delete next.city
        delete next.state
        return next
      })
      toast({
        title: 'Endereço encontrado!',
        description: `${address.logradouro ? address.logradouro + ', ' : ''}${address.localidade} - ${address.uf}`,
      })
    } catch (err: unknown) {
      toast({
        variant: 'destructive',
        title: 'Erro no CEP',
        description: err instanceof Error ? err.message : 'CEP não encontrado.',
      })
    } finally {
      setIsSearchingCep(false)
    }
  }

  // File Upload Handling
  const handlePhotoChange = (file: File | null) => {
    if (!file) {
      setFormData((prev) => ({ ...prev, photo: null }))
      setPhotoPreview(null)
      return
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      toast({
        variant: 'destructive',
        title: 'Formato inválido',
        description: 'Por favor, selecione uma imagem PNG, JPG ou WebP.',
      })
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      toast({
        variant: 'destructive',
        title: 'Arquivo muito grande',
        description: 'O tamanho máximo permitido é de 2MB.',
      })
      return
    }

    setFormData((prev) => ({ ...prev, photo: file }))
    const reader = new FileReader()
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  // Validation per section
  const validateStep = (stepNumber: number): boolean => {
    const stepErrors: Record<string, string> = {}

    if (stepNumber === 1) {
      if (!formData.full_name.trim()) stepErrors.full_name = 'Nome completo é obrigatório.'
      if (!formData.email.trim()) stepErrors.email = 'E-mail é obrigatório.'
      if (!formData.date_of_birth) stepErrors.date_of_birth = 'Data de nascimento é obrigatória.'
      if (!formData.phone.trim()) {
        stepErrors.phone = 'Telefone é obrigatório.'
      } else if (formData.phone.replace(/\D/g, '').length < 10) {
        stepErrors.phone = 'Insira um telefone válido com DDD.'
      }
    }

    if (stepNumber === 2) {
      if (!formData.cep.trim() || formData.cep.replace(/\D/g, '').length !== 8) {
        stepErrors.cep = 'CEP válido com 8 dígitos é obrigatório.'
      }
      if (!formData.street.trim()) stepErrors.street = 'Rua é obrigatória.'
      if (!formData.number.trim()) stepErrors.number = 'Número é obrigatório.'
      if (!formData.neighborhood.trim()) stepErrors.neighborhood = 'Bairro é obrigatório.'
      if (!formData.city.trim()) stepErrors.city = 'Cidade é obrigatória.'
      if (!formData.state.trim()) stepErrors.state = 'Estado é obrigatório.'
    }

    if (stepNumber === 3) {
      if (!formData.interests || formData.interests.length === 0) {
        stepErrors.interests = 'Selecione ao menos 1 área de interesse.'
      }
      if (!formData.contact_preference) {
        stepErrors.contact_preference = 'Selecione a preferência de contato.'
      }
    }

    if (stepNumber === 4) {
      if (!formData.consent) {
        stepErrors.consent = 'Você precisa concordar com os Termos de Uso.'
      }
    }

    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      toast({
        variant: 'destructive',
        title: 'Campos incompletos',
        description: 'Por favor, revise as etapas do formulário antes de enviar.',
      })
      return
    }

    setIsSubmitting(true)
    setShowConfettiRipple(true)

    try {
      await createSubmission(formData)
      toast({
        title: 'Formulário enviado com sucesso!',
        description: 'Suas respostas foram registradas no sistema.',
      })
      navigate('/submissoes')
    } catch (err: unknown) {
      setShowConfettiRipple(false)
      const fieldErrs = extractFieldErrors(err)
      if (Object.keys(fieldErrs).length > 0) {
        setErrors(fieldErrs)
      }
      toast({
        variant: 'destructive',
        title: 'Erro ao salvar submissão',
        description: getErrorMessage(err) || 'Verifique as informações preenchidas.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const stepsMeta = [
    { number: 1, label: 'Dados Pessoais', icon: User },
    { number: 2, label: 'Endereço', icon: MapPin },
    { number: 3, label: 'Preferências', icon: Sliders },
    { number: 4, label: 'Finalização', icon: CheckSquare },
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Mobile Top Progress Bar */}
      <div className="lg:hidden bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-800">Passo {currentStep} de 4</span>
          <span className="text-xs font-medium text-indigo-600">
            {stepsMeta[currentStep - 1].label}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {stepsMeta.map((s) => (
            <div
              key={s.number}
              className={`h-2 rounded-full transition-all duration-300 ${
                s.number < currentStep
                  ? 'bg-emerald-500'
                  : s.number === currentStep
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600'
                    : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Grid: Sticky summary on left (desktop), Form on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Summary and Navigation Stepper (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
          <Card className="rounded-2xl border-slate-200 shadow-sm bg-white overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-indigo-600 to-violet-600" />
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold text-slate-900">Progresso do Envio</CardTitle>
              <CardDescription className="text-slate-500">
                Preencha todas as etapas para submeter sua resposta
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {stepsMeta.map((step) => {
                const Icon = step.icon
                const isCompleted = currentStep > step.number
                const isCurrent = currentStep === step.number

                return (
                  <div
                    key={step.number}
                    className={`flex items-start gap-3.5 p-3 rounded-xl transition-all ${
                      isCurrent
                        ? 'bg-indigo-50/80 border border-indigo-100 text-indigo-900 shadow-xs'
                        : isCompleted
                          ? 'text-slate-700 hover:bg-slate-50'
                          : 'text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-all flex-shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : isCurrent
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                            : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.number}
                    </div>
                    <div className="space-y-0.5">
                      <p className={`text-sm font-semibold ${isCurrent ? 'text-indigo-950' : ''}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-slate-500">
                        {isCompleted
                          ? 'Concluído com sucesso'
                          : isCurrent
                            ? 'Em preenchimento...'
                            : 'Aguardando'}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* Summary snapshot card */}
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-500">Respondente:</span>
                  <span className="font-medium text-slate-900 truncate max-w-[140px]">
                    {formData.full_name || 'Não informado'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Local:</span>
                  <span className="font-medium text-slate-900">
                    {formData.city ? `${formData.city} - ${formData.state}` : '—'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Áreas:</span>
                  <span className="font-medium text-slate-900">
                    {formData.interests.length > 0 ? `${formData.interests.length} sel.` : '—'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Right Column: Multi-Step Form */}
        <section className="lg:col-span-8">
          <form onSubmit={handleSubmit} noValidate>
            <Card className="rounded-2xl border-slate-200/90 shadow-lg shadow-slate-200/40 bg-white">
              <CardHeader className="border-b border-slate-100 pb-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Etapa {currentStep} de 4
                    </span>
                    <CardTitle className="text-2xl font-bold text-slate-900">
                      {stepsMeta[currentStep - 1].label}
                    </CardTitle>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600">
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Dados seguros</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-6 pb-8 space-y-6">
                {/* SECTION 1: Dados Pessoais */}
                {currentStep === 1 && (
                  <div className="space-y-5 animate-fade-in">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <Label htmlFor="full_name" className="text-sm font-medium text-slate-700">
                        Nome Completo <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                        <Input
                          id="full_name"
                          placeholder="Ex: Matheus Silva"
                          value={formData.full_name}
                          onChange={(e) => {
                            setFormData({ ...formData, full_name: e.target.value })
                            if (errors.full_name) setErrors({ ...errors, full_name: '' })
                          }}
                          className={`pl-10 h-11 rounded-xl ${
                            errors.full_name ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                      </div>
                      {errors.full_name && (
                        <p className="text-xs text-red-500 font-medium">{errors.full_name}</p>
                      )}
                    </div>

                    {/* Email (readOnly prefilled) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                          E-mail <span className="text-red-500">*</span>
                        </Label>
                        <span className="text-xs text-slate-600 font-mono">Vinculado à conta</span>
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          readOnly
                          className="pl-10 h-11 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed border-slate-200"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-xs text-red-500 font-medium">{errors.email}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Date of Birth */}
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="date_of_birth"
                          className="text-sm font-medium text-slate-700"
                        >
                          Data de Nascimento <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                          <Input
                            id="date_of_birth"
                            type="date"
                            value={
                              formData.date_of_birth
                                ? formData.date_of_birth.split('T')[0].split(' ')[0]
                                : ''
                            }
                            onChange={(e) => {
                              setFormData({ ...formData, date_of_birth: e.target.value })
                              if (errors.date_of_birth) setErrors({ ...errors, date_of_birth: '' })
                            }}
                            className={`pl-10 h-11 rounded-xl ${
                              errors.date_of_birth
                                ? 'border-red-500 focus-visible:ring-red-400'
                                : ''
                            }`}
                          />
                        </div>
                        {errors.date_of_birth && (
                          <p className="text-xs text-red-500 font-medium">{errors.date_of_birth}</p>
                        )}
                      </div>

                      {/* Gender */}
                      <div className="space-y-1.5">
                        <Label className="text-sm font-medium text-slate-700">Gênero</Label>
                        <Select
                          value={formData.gender}
                          onValueChange={(val) => setFormData({ ...formData, gender: val })}
                        >
                          <SelectTrigger className="h-11 rounded-xl">
                            <SelectValue placeholder="Selecione o gênero" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Masculino">Masculino</SelectItem>
                            <SelectItem value="Feminino">Feminino</SelectItem>
                            <SelectItem value="Prefiro não informar">
                              Prefiro não informar
                            </SelectItem>
                            <SelectItem value="Outro">Outro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-sm font-medium text-slate-700">
                        Telefone / WhatsApp <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                        <Input
                          id="phone"
                          placeholder="(11) 98765-4321"
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: maskPhone(e.target.value) })
                            if (errors.phone) setErrors({ ...errors, phone: '' })
                          }}
                          className={`pl-10 h-11 rounded-xl ${
                            errors.phone ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-red-500 font-medium">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* SECTION 2: Endereço (ViaCEP) */}
                {currentStep === 2 && (
                  <div className="space-y-5 animate-fade-in">
                    {/* CEP Lookup */}
                    <div className="space-y-1.5">
                      <Label htmlFor="cep" className="text-sm font-medium text-slate-700">
                        CEP <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                          <Input
                            id="cep"
                            placeholder="00000-000"
                            value={formData.cep}
                            onChange={(e) => {
                              const masked = maskCep(e.target.value)
                              setFormData({ ...formData, cep: masked })
                              if (masked.replace(/\D/g, '').length === 8) {
                                handleLookupCep(masked)
                              }
                              if (errors.cep) setErrors({ ...errors, cep: '' })
                            }}
                            className={`pl-10 h-11 rounded-xl ${
                              errors.cep ? 'border-red-500 focus-visible:ring-red-400' : ''
                            }`}
                          />
                        </div>
                        <Button
                          type="button"
                          onClick={() => handleLookupCep()}
                          disabled={isSearchingCep}
                          className="h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium"
                        >
                          {isSearchingCep ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Buscando...
                            </>
                          ) : (
                            <>
                              <Search className="w-4 h-4 mr-1.5" />
                              Buscar
                            </>
                          )}
                        </Button>
                      </div>
                      {errors.cep && (
                        <p className="text-xs text-red-500 font-medium">{errors.cep}</p>
                      )}
                      <p className="text-xs text-slate-600 flex items-center gap-1">
                        <Info className="w-3.5 h-3.5" /> Digite 8 dígitos para preenchimento
                        automático.
                      </p>
                    </div>

                    {/* Street */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label htmlFor="street" className="text-sm font-medium text-slate-700">
                          Rua / Logradouro <span className="text-red-500">*</span>
                        </Label>
                        {addressLocked && (
                          <button
                            type="button"
                            onClick={() => setAddressLocked(false)}
                            className="text-xs text-indigo-600 hover:underline"
                          >
                            Editar manualmente
                          </button>
                        )}
                      </div>
                      <Input
                        id="street"
                        placeholder="Ex: Avenida Paulista"
                        value={formData.street}
                        readOnly={addressLocked}
                        onChange={(e) => {
                          setFormData({ ...formData, street: e.target.value })
                          if (errors.street) setErrors({ ...errors, street: '' })
                        }}
                        className={`h-11 rounded-xl ${addressLocked ? 'bg-slate-50' : ''} ${
                          errors.street ? 'border-red-500 focus-visible:ring-red-400' : ''
                        }`}
                      />
                      {errors.street && (
                        <p className="text-xs text-red-500 font-medium">{errors.street}</p>
                      )}
                    </div>

                    {/* Number & Complement */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="space-y-1.5 sm:col-span-1">
                        <Label htmlFor="number" className="text-sm font-medium text-slate-700">
                          Número <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="number"
                          placeholder="Ex: 1000"
                          value={formData.number}
                          onChange={(e) => {
                            setFormData({ ...formData, number: e.target.value })
                            if (errors.number) setErrors({ ...errors, number: '' })
                          }}
                          className={`h-11 rounded-xl ${
                            errors.number ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                        {errors.number && (
                          <p className="text-xs text-red-500 font-medium">{errors.number}</p>
                        )}
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <Label htmlFor="complement" className="text-sm font-medium text-slate-700">
                          Complemento <span className="text-slate-400 text-xs">(opcional)</span>
                        </Label>
                        <Input
                          id="complement"
                          placeholder="Ex: Apto 124, Bloco B"
                          value={formData.complement}
                          onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                          className="h-11 rounded-xl"
                        />
                      </div>
                    </div>

                    {/* Neighborhood, City, State */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="neighborhood"
                          className="text-sm font-medium text-slate-700"
                        >
                          Bairro <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="neighborhood"
                          placeholder="Ex: Bela Vista"
                          value={formData.neighborhood}
                          readOnly={addressLocked}
                          onChange={(e) => {
                            setFormData({ ...formData, neighborhood: e.target.value })
                            if (errors.neighborhood) setErrors({ ...errors, neighborhood: '' })
                          }}
                          className={`h-11 rounded-xl ${addressLocked ? 'bg-slate-50' : ''} ${
                            errors.neighborhood ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                        {errors.neighborhood && (
                          <p className="text-xs text-red-500 font-medium">{errors.neighborhood}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="city" className="text-sm font-medium text-slate-700">
                          Cidade <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="city"
                          placeholder="Ex: São Paulo"
                          value={formData.city}
                          readOnly={addressLocked}
                          onChange={(e) => {
                            setFormData({ ...formData, city: e.target.value })
                            if (errors.city) setErrors({ ...errors, city: '' })
                          }}
                          className={`h-11 rounded-xl ${addressLocked ? 'bg-slate-50' : ''} ${
                            errors.city ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                        {errors.city && (
                          <p className="text-xs text-red-500 font-medium">{errors.city}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="state" className="text-sm font-medium text-slate-700">
                          Estado (UF) <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="state"
                          maxLength={2}
                          placeholder="SP"
                          value={formData.state}
                          readOnly={addressLocked}
                          onChange={(e) => {
                            setFormData({ ...formData, state: e.target.value.toUpperCase() })
                            if (errors.state) setErrors({ ...errors, state: '' })
                          }}
                          className={`h-11 rounded-xl uppercase ${addressLocked ? 'bg-slate-50' : ''} ${
                            errors.state ? 'border-red-500 focus-visible:ring-red-400' : ''
                          }`}
                        />
                        {errors.state && (
                          <p className="text-xs text-red-500 font-medium">{errors.state}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION 3: Preferências */}
                {currentStep === 3 && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Interests Checkbox Group */}
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-slate-900">
                          Áreas de Interesse <span className="text-red-500">*</span>
                        </Label>
                        <p className="text-xs text-slate-500">Selecione ao menos uma categoria</p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {INTEREST_OPTIONS.map((interest) => {
                          const isChecked = formData.interests.includes(interest)
                          return (
                            <label
                              key={interest}
                              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                                isChecked
                                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 shadow-xs'
                                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <Checkbox
                                checked={isChecked}
                                onCheckedChange={(checked) => {
                                  const updated = checked
                                    ? [...formData.interests, interest]
                                    : formData.interests.filter((i) => i !== interest)
                                  setFormData({ ...formData, interests: updated })
                                  if (errors.interests) setErrors({ ...errors, interests: '' })
                                }}
                                className="rounded data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                              />
                              <span className="text-sm font-medium">{interest}</span>
                            </label>
                          )
                        })}
                      </div>
                      {errors.interests && (
                        <p className="text-xs text-red-500 font-medium">{errors.interests}</p>
                      )}
                    </div>

                    {/* Contact Preference Radio Group */}
                    <div className="space-y-3 pt-2">
                      <Label className="text-sm font-medium text-slate-900">
                        Formato de Contato Preferido
                      </Label>
                      <RadioGroup
                        value={formData.contact_preference}
                        onValueChange={(val) =>
                          setFormData({ ...formData, contact_preference: val })
                        }
                        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                      >
                        {['E-mail', 'Telefone', 'WhatsApp'].map((option) => (
                          <label
                            key={option}
                            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                              formData.contact_preference === option
                                ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-medium'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <RadioGroupItem value={option} id={`contact-${option}`} />
                            <span className="text-sm">{option}</span>
                          </label>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Rating 1-5 */}
                    <div className="space-y-2 pt-2">
                      <Label className="text-sm font-medium text-slate-900">
                        Nível de Satisfação com o Site
                      </Label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled =
                            (hoverRating !== null ? hoverRating : formData.rating) >= star
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFormData({ ...formData, rating: star })}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(null)}
                              className="p-1 rounded-lg transition-transform hover:scale-125 focus:outline-none"
                              aria-label={`Avaliar ${star} estrelas`}
                            >
                              <Star
                                className={`w-8 h-8 transition-colors ${
                                  isFilled ? 'text-amber-400 fill-amber-400' : 'text-slate-300'
                                }`}
                              />
                            </button>
                          )
                        })}
                        <span className="ml-2 text-sm font-semibold text-slate-700">
                          {formData.rating} de 5 estrelas
                        </span>
                      </div>
                    </div>

                    {/* Feedback with character counter 0/500 */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex justify-between items-center">
                        <Label htmlFor="feedback" className="text-sm font-medium text-slate-700">
                          Feedback Livre <span className="text-slate-400 text-xs">(opcional)</span>
                        </Label>
                        <span className="text-xs text-slate-600">
                          {formData.feedback?.length || 0}/500
                        </span>
                      </div>
                      <Textarea
                        id="feedback"
                        maxLength={500}
                        placeholder="Conte-nos como foi sua experiência ou envie sugestões..."
                        value={formData.feedback}
                        onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                        rows={4}
                        className="rounded-xl resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* SECTION 4: Finalização (Upload & Consent) */}
                {currentStep === 4 && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Drag and drop photo upload */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-slate-900">
                        Upload de Foto ou Avatar{' '}
                        <span className="text-slate-400 text-xs">(opcional)</span>
                      </Label>

                      {photoPreview ? (
                        <div className="relative w-full p-4 border border-indigo-200 bg-indigo-50/40 rounded-2xl flex items-center gap-4">
                          <img
                            src={photoPreview}
                            alt="Preview"
                            className="w-20 h-20 rounded-xl object-cover border border-indigo-200 shadow-sm"
                          />
                          <div className="space-y-1 flex-1 min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {formData.photo?.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {((formData.photo?.size || 0) / 1024).toFixed(1)} KB
                            </p>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handlePhotoChange(null)}
                              className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50 p-0 h-auto font-medium"
                            >
                              <X className="w-3.5 h-3.5 mr-1 inline" />
                              Remover foto
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <label
                          htmlFor="photo-upload"
                          className="flex flex-col items-center justify-center w-full p-8 border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/30 rounded-2xl cursor-pointer transition-all group"
                        >
                          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Upload className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-semibold text-slate-800">
                            Clique ou arraste uma foto aqui
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Formatos suportados: PNG, JPG ou WebP (Máx. 2MB)
                          </p>
                          <input
                            id="photo-upload"
                            type="file"
                            accept="image/png, image/jpeg, image/webp"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handlePhotoChange(e.target.files[0])
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>

                    {/* Summary confirmation preview */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Resumo dos Dados Informados
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div>
                          <span className="text-slate-500">Nome:</span>{' '}
                          <span className="font-semibold text-slate-800">{formData.full_name}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">E-mail:</span>{' '}
                          <span className="font-semibold text-slate-800">{formData.email}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Cidade/UF:</span>{' '}
                          <span className="font-semibold text-slate-800">
                            {formData.city} - {formData.state}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">Contato:</span>{' '}
                          <span className="font-semibold text-slate-800">
                            {formData.contact_preference}
                          </span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-slate-500">Interesses:</span>{' '}
                          <span className="font-semibold text-slate-800">
                            {formData.interests.join(', ') || 'Nenhum selecionado'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div className="space-y-1.5 pt-2">
                      <label className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/60 transition">
                        <Checkbox
                          checked={formData.consent}
                          onCheckedChange={(checked) => {
                            setFormData({ ...formData, consent: Boolean(checked) })
                            if (errors.consent) setErrors({ ...errors, consent: '' })
                          }}
                          className="mt-0.5 rounded data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                        />
                        <span className="text-xs text-slate-700 leading-relaxed">
                          Li e concordo com os{' '}
                          <span className="font-semibold text-indigo-600 underline">
                            Termos de Uso
                          </span>{' '}
                          e a{' '}
                          <span className="font-semibold text-indigo-600 underline">
                            Política de Privacidade
                          </span>{' '}
                          da plataforma Coleta+. <span className="text-red-500">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p className="text-xs text-red-500 font-medium">{errors.consent}</p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>

              {/* Navigation Actions Footer */}
              <div className="border-t border-slate-100 p-6 flex items-center justify-between bg-slate-50/50 rounded-b-2xl">
                {currentStep > 1 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={prevStep}
                    disabled={isSubmitting}
                    className="text-slate-600 hover:text-slate-900 font-medium rounded-xl"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1.5" />
                    Voltar
                  </Button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold px-6 rounded-xl shadow-md shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Avançar
                    <ChevronRight className="w-4 h-4 ml-1.5" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold px-8 py-2.5 rounded-xl shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                      showConfettiRipple ? 'ring-4 ring-indigo-400/50' : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Enviando Formulário...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Enviar Formulário
                      </>
                    )}
                  </Button>
                )}
              </div>
            </Card>
          </form>
        </section>
      </div>
    </div>
  )
}
