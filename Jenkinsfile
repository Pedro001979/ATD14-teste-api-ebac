pipeline {
    agente any

    stages {
        stage('Clonar Repositorio') {
            steps {
                git branch: 'main', url: 'https://github.com/EBAC-QE/teste-api-ebac.git'
            }
        }
        stage('Instalar Dependências') {
            steps {
                bat 'npm install'
            }
        }
        stage('Executar Testes') {
            steps {
                bat '''NO_COLOR=1 npm run cy:run'''
            }
        }
    }
}