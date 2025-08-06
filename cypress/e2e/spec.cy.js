describe('Busca por Pacto Soluções no Yahoo', () => {
  it('Deve buscar por "Pacto Soluções" e validar os resultados', () => {
    cy.visit('https://br.search.yahoo.com/');

    cy.get('body').then((body) => {
      if (body.find('button:contains("Accept all")').length > 0) {
        cy.contains('Accept all').click();
      }

    });
    cy.get('input[name="p"]').type('Pacto Soluções{enter}');

    // Verificar se há algum resultado com o texto "Pacto"
    cy.get('#web ol li').should('exist');
    cy.get('#web ol li').first().should('contain.text', 'Pacto');
  });
});
