/// <reference types="cypress" />
import { faker } from '@faker-js/faker';
import contrato from '../Contratos/Usuarios.Contratos'
describe('Testes da Funcionalidade Usuários', () => {

    it('Deve validar contrato de usuários', () => {
         cy.request('usuarios').then(response => {
            return contrato.validateAsync(response.body)
        })
    });

    it('Deve listar usuários cadastrados - GET', () => {
        cy.request({
            method: 'GET',
            url: '/usuarios'
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('usuarios')
        })
    });

    it('Deve cadastrar um usuário com sucesso - POST', () => {
        const nome = faker.person.fullName();
        const email = faker.internet.email();
        const senha = faker.internet.password({ length: 5, });
        cy.CadastrarUsuario(nome, email, senha)
            .should((response) => {
                expect(response.status).to.eq(201)
                expect(response.body.message).to.eq('Cadastro realizado com sucesso')
            });
    });

    it('Deve validar um usuário com email inválido - POST', () => {
        const nome = faker.person.fullName();
        const senha = faker.internet.password({ length: 5, });
        cy.CadastrarUsuario(nome, 'fulano@qa.com', senha)
            .should((response) => {
                expect(response.status).to.eq(400)
                expect(response.body.message).to.eq("Este email já está sendo usado")
            });
    });

    it('Deve editar um usuário previamente cadastrado - PUT', () => {
        const nome = faker.person.fullName();
        const nomeAlterado = faker.person.fullName();
        const email = faker.internet.email();
        const emailAlterado = faker.internet.email();
        const senha = faker.internet.password({ length: 5, });
        const senhaAlterada = faker.internet.password({ length: 5, });
        cy.CadastrarUsuario(nome, email, senha)
            .then((response) => {
                let id = response.body._id
                cy.request({
                    method: 'PUT',
                    url: `usuarios/${id}`,
                    body: {
                        "nome": nomeAlterado,
                        "email": emailAlterado,
                        "password": senhaAlterada,
                        "administrador": "true"
                    }
                }).should((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body.message).to.eq("Registro alterado com sucesso")
                });
            });
    });

    it('Deve deletar um usuário previamente cadastrado - DELETE', () => {
        const nome = faker.person.fullName();
        const email = faker.internet.email();
        const senha = faker.internet.password({ length: 5, });
        cy.CadastrarUsuario(nome, email, senha)
            .then((response) => {
                let id = response.body._id
                cy.request({
                    method: 'DELETE',
                    url: `usuarios/${id}`,
                }).should((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body.message).to.eq("Registro excluído com sucesso")
                });
            });
    });
})
