/// <reference types="cypress" />
import contrato from '../Contratos/Produtos.Cotratos'

describe('Teste de API - Produtos', () => {

    let token
    beforeEach(() => {
        cy.Token('fulano@qa.com', 'teste').then(tkn => {
            token = tkn
        })
    });

    it('Deve validar contrato de Produtos', () => {
        cy.request('produtos').then(response => {
            return contrato.validateAsync(response.body)
        })
    })


    it('Deve Listar Produtos - GET', () => {
        cy.request({
            method: 'GET',
            url: '/produtos'
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('produtos')
        })
    });

    it('Deve Cadastrar Produto - POST', () => {
        let Produto = `Produto EBAC ${Math.floor(Math.random() * 100000000)}`;
        cy.CadastrarProduto(token, Produto, 470, "Headset Gamer RGB", 381)
            .should((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.message).to.eq('Cadastro realizado com sucesso');
            });

    });

    it.only('Deve Validar mensagem de produto cadastrado anteriormente - POST ', () => {
        cy.CadastrarProduto(token, "Headset Gamer RGB", 470, "Headset Gamer RGB", 381)
            .should((response) => {
                expect(response.status).to.eq(400);
                expect(response.body.message).to.eq('Já existe produto com esse nome');
            });

    });

    it('Deve Editar um Produto com Sucesso - PUT', () => {
        let Produto = `Produto EBAC Editar ${Math.floor(Math.random() * 100000000)}`;
        cy.CadastrarProduto(token, Produto, 470, "Produto Editado", 381)
            .then((response) => {
                let id = response.body._id
                cy.request({
                    method: 'PUT',
                    url: `produtos/${id}`,
                    headers: { authorization: token },
                    body: {
                        "nome": Produto,
                        "preco": 470,
                        "descricao": "Mouse",
                        "quantidade": 381
                    }
                }).should((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body.message).to.eq('Registro alterado com sucesso');
                });
            })

    })

    it('Deve Deletar um Produto com Sucesso - DELETE', () => {
        cy.CadastrarProduto(token, "Produto EBAC Delete", 470, "Produto Delete", 381)
            .then(response => {
                let id = response.body._id
                cy.request({
                    method: 'DELETE',
                    url: `produtos/${id}`,
                    headers: { authorization: token },
                }).should((response) => {
                    expect(response.status).to.eq(200);
                    expect(response.body.message).to.eq('Registro excluído com sucesso');
                });
            })
    })
})