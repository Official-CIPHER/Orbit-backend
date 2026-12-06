
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Check JavaScript Syntax') {
            steps {
                sh 'node --check index.js'
            }
        }
    }
}
