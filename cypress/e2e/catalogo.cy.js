describe('Funcionalidade: Catálogo de livros', () => {

    beforeEach(() => {
        cy.visit('catalog.html')
    });
    
    it('Deve clicar no botão Adicionar à cesta', () => {
        cy.get(':nth-child(1) > .card > .card-body > .mt-auto > .d-grid > .btn-primary').click()
        cy.get('#cart-count').should('contain', 1)
    });
    
    it('Deve clicar em todos os botões adicionar à cesta', () => {
        cy.get('.btn-primary').click({ multiple: true })
    });

    it('Deve clicar no primeiro botão adicionar à cesta', () => {
        cy.get('.btn-primary').first().click()
    });

    it('Deve clicar no último botão adicionar à cesta', () => {
        cy.get('.btn-primary').last().click()
    });

     it('Deve clicar no terceiro botão adicionar à cesta', () => {
        cy.get('.btn-primary').eq(2).click()
    });

    it('Deve clicar no terceiro botão adicionar à cesta', () => {
        cy.get('.btn-primary').eq(4).click()
        cy.get('#global-alert-container').should('contain', "A Metamorfose")
    });

    it('Deve clicar no nome do livro e direcionar para a tela do livro', () => {
        cy.contains('Dom Casmurro').click()
        cy.url().should('include', 'book-details')
        cy.get('#add-to-cart-btn').click()
        cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso!')
    });

    it.only('Deve selecionar todas as categorias e em seguida limpar os filtros ', () => {
        cy.get('#category-filter').select('Biografia')
        cy.get('#filter-description').should('contain', 'Categoria: Biografia')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Estratégia')
        cy.get('#filter-description').should('contain', 'Categoria: Estratégia')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Fantasia')
        cy.get('#filter-description').should('contain', 'Categoria: Fantasia')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Ficção')
        cy.get('#filter-description').should('contain', 'Categoria: Ficção')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Ficção Clássica')
        cy.get('#filter-description').should('contain', 'Categoria: Ficção Clássica')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Geral')
        cy.get('#filter-description').should('contain', 'Categoria: Geral')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Infantil')
        cy.get('#filter-description').should('contain', 'Categoria: Infantil')
        cy.get('#clear-filters').click()        
        cy.get('#category-filter').select('Mistério')
        cy.get('#filter-description').should('contain', 'Categoria: Mistério')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Poesia')
        cy.get('#filter-description').should('contain', 'Categoria: Poesia')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Realismo Mágico')
        cy.get('#filter-description').should('contain', 'Categoria: Realismo Mágico')
        cy.get('#clear-filters').click()
        cy.get('#category-filter').select('Romance')
        cy.get('#filter-description').should('contain', 'Categoria: Romance')
        cy.get('#clear-filters').click()       
    });


});