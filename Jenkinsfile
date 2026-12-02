pipeline {

    agent any

    environment {
        IMAGE_NAME = "cicd-dashboard:latest"
        CONTAINER_NAME = "cicd-dashboard-container"
        HOST_PORT = "8081"
        CONTAINER_PORT = "3000"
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
                echo 'Running application tests...'
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'

                sh '''
                    docker build -t ${IMAGE_NAME} .
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application container...'

                sh '''
                    echo "Stopping old container if it exists..."

                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true

                    echo "Starting new container..."

                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        -p ${HOST_PORT}:${CONTAINER_PORT} \
                        ${IMAGE_NAME}

                    echo "Container started successfully."

                    docker ps --filter "name=${CONTAINER_NAME}"
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Verifying deployed application...'

                sh '''
                    echo "Waiting for application to start..."
                    sleep 5

                    echo "Checking container status..."

                    STATUS=$(docker inspect -f '{{.State.Status}}' ${CONTAINER_NAME})

                    if [ "$STATUS" != "running" ]; then
                        echo "ERROR: Container is not running."
                        echo "Container logs:"
                        docker logs ${CONTAINER_NAME}
                        exit 1
                    fi

                    echo "Container is running successfully."

                    echo "Testing application health endpoint..."

                    docker exec ${CONTAINER_NAME} \
                        wget -qO- http://localhost:${CONTAINER_PORT}/health

                    echo ""
                    echo "Application health check passed successfully."
                '''
            }
        }
    }

    post {

        success {
            echo '======================================'
            echo 'CI/CD PIPELINE COMPLETED SUCCESSFULLY'
            echo '======================================'
            echo 'Application is available at:'
            echo 'http://localhost:8081'
            echo 'Health endpoint:'
            echo 'http://localhost:8081/health'
        }

        failure {
            echo '======================================'
            echo 'CI/CD PIPELINE FAILED'
            echo '======================================'
            echo 'Check the Jenkins console output for details.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}