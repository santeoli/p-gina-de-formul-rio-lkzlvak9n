import type { RecordModel } from 'pocketbase'

export interface User {
  id: string
  email: string
  name?: string
  avatar?: string
  created: string
  updated: string
}

export interface FormSubmission extends RecordModel {
  id: string
  owner: string
  full_name: string
  email: string
  date_of_birth: string
  gender: 'Masculino' | 'Feminino' | 'Prefiro não informar' | 'Outro' | string
  phone: string
  cep: string
  street: string
  number: string
  complement: string
  neighborhood: string
  city: string
  state: string
  interests: string[]
  contact_preference: 'E-mail' | 'Telefone' | 'WhatsApp' | string
  rating: number
  feedback?: string
  photo?: string
  consent: boolean
  created: string
  updated: string
  expand?: {
    owner?: User
  }
}

export interface FormSubmissionInput {
  full_name: string
  email: string
  date_of_birth: string
  gender: string
  phone: string
  cep: string
  street: string
  number: string
  complement: string
  neighborhood: string
  city: string
  state: string
  interests: string[]
  contact_preference: string
  rating: number
  feedback?: string
  photo?: File | null
  consent: boolean
}

export interface ViaCepResponse {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  ibge?: string
  gia?: string
  ddd?: string
  siafi?: string
  erro?: boolean | string
}
