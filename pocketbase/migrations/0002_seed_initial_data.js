migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const submissionsCol = app.findCollectionByNameOrId('form_submissions')

    let userRecord
    try {
      userRecord = app.findAuthRecordByEmail('_pb_users_auth_', 'santmatheusilv@gmail.com')
    } catch (_) {
      userRecord = new Record(users)
      userRecord.setEmail('santmatheusilv@gmail.com')
      userRecord.setPassword('Skip@Pass')
      userRecord.setVerified(true)
      userRecord.set('name', 'Matheus Silva')
      app.save(userRecord)
    }

    // Seed sample submissions if not already present
    const existingSubmissions = app.findRecordsByFilter(
      'form_submissions',
      `owner = '${userRecord.id}'`,
      '-created',
      10,
      0,
    )

    if (existingSubmissions.length === 0) {
      // Submission 1: São Paulo - Tech
      const sub1 = new Record(submissionsCol)
      sub1.set('owner', userRecord.id)
      sub1.set('full_name', 'Matheus Silva')
      sub1.set('email', 'santmatheusilv@gmail.com')
      sub1.set('date_of_birth', '1995-06-15 00:00:00.000Z')
      sub1.set('gender', 'Masculino')
      sub1.set('phone', '(11) 98765-4321')
      sub1.set('cep', '01310-100')
      sub1.set('street', 'Avenida Paulista')
      sub1.set('number', '1000')
      sub1.set('complement', 'Apto 124')
      sub1.set('neighborhood', 'Bela Vista')
      sub1.set('city', 'São Paulo')
      sub1.set('state', 'SP')
      sub1.set('interests', ['Tecnologia', 'Design'])
      sub1.set('contact_preference', 'WhatsApp')
      sub1.set('rating', 5)
      sub1.set(
        'feedback',
        'Excelente experiência no preenchimento do formulário! A busca por CEP é incrivelmente rápida.',
      )
      sub1.set('consent', true)
      app.save(sub1)

      // Submission 2: Rio de Janeiro - Finanças / Educação
      const sub2 = new Record(submissionsCol)
      sub2.set('owner', userRecord.id)
      sub2.set('full_name', 'Camila Alcantara')
      sub2.set('email', 'santmatheusilv@gmail.com')
      sub2.set('date_of_birth', '1998-03-22 00:00:00.000Z')
      sub2.set('gender', 'Feminino')
      sub2.set('phone', '(21) 99887-7665')
      sub2.set('cep', '22041-001')
      sub2.set('street', 'Avenida Nossa Senhora de Copacabana')
      sub2.set('number', '500')
      sub2.set('complement', 'Bloco B Sala 301')
      sub2.set('neighborhood', 'Copacabana')
      sub2.set('city', 'Rio de Janeiro')
      sub2.set('state', 'RJ')
      sub2.set('interests', ['Finanças', 'Educação'])
      sub2.set('contact_preference', 'E-mail')
      sub2.set('rating', 5)
      sub2.set('feedback', 'Design muito intuitivo e etapas bem divididas. Parabéns à equipe!')
      sub2.set('consent', true)
      app.save(sub2)

      // Submission 3: Curitiba - Marketing / Saúde
      const sub3 = new Record(submissionsCol)
      sub3.set('owner', userRecord.id)
      sub3.set('full_name', 'Rodrigo Mendes')
      sub3.set('email', 'santmatheusilv@gmail.com')
      sub3.set('date_of_birth', '1992-11-08 00:00:00.000Z')
      sub3.set('gender', 'Masculino')
      sub3.set('phone', '(41) 97654-3210')
      sub3.set('cep', '80020-000')
      sub3.set('street', 'Rua XV de Novembro')
      sub3.set('number', '150')
      sub3.set('complement', '')
      sub3.set('neighborhood', 'Centro')
      sub3.set('city', 'Curitiba')
      sub3.set('state', 'PR')
      sub3.set('interests', ['Marketing', 'Saúde'])
      sub3.set('contact_preference', 'Telefone')
      sub3.set('rating', 4)
      sub3.set(
        'feedback',
        'Formulário super limpo e direto ao ponto. Gostei muito da validação em tempo real.',
      )
      sub3.set('consent', true)
      app.save(sub3)
    }
  },
  (app) => {
    try {
      const user = app.findAuthRecordByEmail('_pb_users_auth_', 'santmatheusilv@gmail.com')
      const records = app.findRecordsByFilter(
        'form_submissions',
        `owner = '${user.id}'`,
        '-created',
        100,
        0,
      )
      for (let r of records) {
        app.delete(r)
      }
    } catch (_) {}
  },
)
