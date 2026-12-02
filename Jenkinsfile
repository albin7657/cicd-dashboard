pipeline {

    agent any

    environment {
        IMAGE_NAME = "cicd-dashboard"
        CONTAINER_NAME = "cicd-dashboard-container"
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies...'
                sh 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Building application...'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'

                sh '''
                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true

                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        -p 8081:3000 \
                        ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Verifying deployed application...'
                sh '''
                    sleep 5
                    curl -f http://localhost:8081/health
                '''
            }
        }
    }

    post {

        success {
            echo '======================================'
            echo 'CI/CD Pipeline completed successfully!'
            echo 'Application: http://localhost:8081'
            echo '======================================'
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}