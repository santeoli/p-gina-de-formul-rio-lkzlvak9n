import type { ViaCepResponse } from '@/types'

export async function fetchAddressByCep(rawCep: string): Promise<ViaCepResponse> {
  const cleanCep = rawCep.replace(/\D/g, '')
  if (cleanCep.length !== 8) {
    throw new Error('O CEP deve conter 8 dígitos.')
  }

  const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
  if (!res.ok) {
    throw new Error('Falha ao consultar o serviço de CEP.')
  }

  const data: ViaCepResponse = await res.json()
  if (data.erro === true || data.erro === 'true') {
    throw new Error('CEP não encontrado.')
  }

  return data
}
