import pb from '@/lib/pocketbase/client'
import type { FormSubmission, FormSubmissionInput } from '@/types'

export async function getSubmissions(): Promise<FormSubmission[]> {
  const records = await pb.collection('form_submissions').getFullList<FormSubmission>({
    sort: '-created',
    expand: 'owner',
  })
  return records
}

export async function getSubmissionById(id: string): Promise<FormSubmission> {
  const record = await pb.collection('form_submissions').getOne<FormSubmission>(id, {
    expand: 'owner',
  })
  return record
}

export async function createSubmission(data: FormSubmissionInput): Promise<FormSubmission> {
  const currentUser = pb.authStore.record
  if (!currentUser) {
    throw new Error('Usuário não autenticado.')
  }

  const formData = new FormData()
  formData.append('owner', currentUser.id)
  formData.append('full_name', data.full_name.trim())
  formData.append('email', data.email.trim())
  formData.append('date_of_birth', data.date_of_birth)
  formData.append('gender', data.gender)
  formData.append('phone', data.phone.trim())
  formData.append('cep', data.cep.trim())
  formData.append('street', data.street.trim())
  formData.append('number', data.number.trim())
  formData.append('complement', data.complement?.trim() || '')
  formData.append('neighborhood', data.neighborhood.trim())
  formData.append('city', data.city.trim())
  formData.append('state', data.state.trim())

  // In PocketBase, array fields in FormData can be appended repeatedly or as JSON
  data.interests.forEach((item) => {
    formData.append('interests', item)
  })

  formData.append('contact_preference', data.contact_preference)
  formData.append('rating', String(data.rating))
  formData.append('feedback', data.feedback?.trim() || '')
  formData.append('consent', String(data.consent))

  if (data.photo instanceof File) {
    formData.append('photo', data.photo)
  }

  const record = await pb.collection('form_submissions').create<FormSubmission>(formData)
  return record
}

export async function deleteSubmission(id: string): Promise<boolean> {
  await pb.collection('form_submissions').delete(id)
  return true
}

export function getFileUrl(collectionNameOrId: string, recordId: string, filename: string): string {
  if (!filename) return ''
  return pb.files.getURL(
    { id: recordId, collectionName: collectionNameOrId } as unknown as {
      id: string
      collectionId: string
    },
    filename,
  )
}
