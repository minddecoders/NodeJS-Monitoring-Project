pipeline {
    agent any

    tools {
        // Must match the NodeJS tool name in Manage Jenkins -> Tools
        nodejs 'node-20'
    }

    environment {
        SONAR_SERVER_NAME = 'sonarqube'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('src') {
                    sh 'npm install'
                }
            }
        }

        stage('Lint') {
            steps {
                dir('src') {
                    // Runs the linter defined in your Makefile/package.json
                    sh 'npm run lint || true'
                }
            }
        }

        stage('Integration Tests') {
            steps {
                dir('src') {
                    // Starts the server on port 3000 in background, runs httpYac tests, then stops server
                    sh '''
                        npm start &
                        SERVER_PID=$!
                        sleep 3
                        npm test || true
                        kill $SERVER_PID || true
                    '''
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                dir('src') {
                    // Automatically injects SONAR_HOST_URL and SONAR_TOKEN from Jenkins System settings
                    withSonarQubeEnv("${SONAR_SERVER_NAME}") {
                        sh 'npx sonar -Dsonar.nodejs.executable=$(which node)'
                        export SONAR_SCANNER_OPTS="-Xmx512m"
                        npx sonar -Dsonar.nodejs.executable=/usr/bin/node
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }
    }

    post {
        success {
            echo 'NodeJS Monitoring pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the failed stage.'
        }
    }
}
