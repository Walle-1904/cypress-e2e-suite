describe('API Tests - JSONPlaceholder', () => {

  it('GET - obtener lista de posts', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.length(100)
      expect(response.body[0]).to.have.property('title')
    })
  })

  it('GET - obtener un post por ID', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('id', 1)
      expect(response.body).to.have.property('title')
    })
  })

  it('POST - crear un nuevo post', () => {
    cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {
      title: 'Test post Wilson',
      body: 'Contenido de prueba',
      userId: 1
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body).to.have.property('id')
      expect(response.body.title).to.eq('Test post Wilson')
    })
  })

  it('DELETE - eliminar un post', () => {
    cy.request('DELETE', 'https://jsonplaceholder.typicode.com/posts/1').then((response) => {
      expect(response.status).to.eq(200)
    })
  })

})