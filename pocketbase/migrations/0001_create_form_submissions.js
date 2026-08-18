migrate(
  (app) => {
    const collection = new Collection({
      name: 'form_submissions',
      type: 'base',
      listRule: "@request.auth.id != '' && owner = @request.auth.id",
      viewRule: "@request.auth.id != '' && owner = @request.auth.id",
      createRule: "@request.auth.id != '' && owner = @request.auth.id",
      updateRule: "@request.auth.id != '' && owner = @request.auth.id",
      deleteRule: "@request.auth.id != '' && owner = @request.auth.id",
      fields: [
        {
          name: 'owner',
          type: 'relation',
          required: true,
          collectionId: '_pb_users_auth_',
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'full_name',
          type: 'text',
          required: true,
        },
        {
          name: 'email',
          type: 'email',
          required: true,
        },
        {
          name: 'date_of_birth',
          type: 'date',
          required: true,
        },
        {
          name: 'gender',
          type: 'select',
          values: ['Masculino', 'Feminino', 'Prefiro não informar', 'Outro'],
          maxSelect: 1,
        },
        {
          name: 'phone',
          type: 'text',
        },
        {
          name: 'cep',
          type: 'text',
        },
        {
          name: 'street',
          type: 'text',
        },
        {
          name: 'number',
          type: 'text',
        },
        {
          name: 'complement',
          type: 'text',
        },
        {
          name: 'neighborhood',
          type: 'text',
        },
        {
          name: 'city',
          type: 'text',
        },
        {
          name: 'state',
          type: 'text',
        },
        {
          name: 'interests',
          type: 'select',
          values: ['Tecnologia', 'Design', 'Marketing', 'Finanças', 'Educação', 'Saúde'],
          maxSelect: 6,
        },
        {
          name: 'contact_preference',
          type: 'select',
          values: ['E-mail', 'Telefone', 'WhatsApp'],
          maxSelect: 1,
        },
        {
          name: 'rating',
          type: 'number',
          min: 1,
          max: 5,
          onlyInt: true,
        },
        {
          name: 'feedback',
          type: 'text',
          max: 500,
        },
        {
          name: 'photo',
          type: 'file',
          maxSelect: 1,
          maxSize: 2097152,
          mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
        },
        {
          name: 'consent',
          type: 'bool',
        },
        {
          name: 'created',
          type: 'autodate',
          onCreate: true,
          onUpdate: false,
        },
        {
          name: 'updated',
          type: 'autodate',
          onCreate: true,
          onUpdate: true,
        },
      ],
      indexes: [
        'CREATE INDEX idx_form_submissions_owner ON form_submissions (owner)',
        'CREATE INDEX idx_form_submissions_created ON form_submissions (created)',
      ],
    })

    app.save(collection)
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId('form_submissions')
      app.delete(collection)
    } catch (_) {}
  },
)
