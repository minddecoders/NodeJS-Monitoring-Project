
pipeline {
    agent {
        label any
    }

    tools {
        // Jenkins → Manage Jenkins → Tools
        nodejs 'node-20'
    }

    environment {
        SONAR_SERVER_NAME = 'sonarqube'
    }

    options {
        timestamps()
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
                    sh 'npm ci'
                }
            }
        }

        stage('Lint') {
            steps {
                dir('src') {
                    sh 'npm run lint'
                }
            }
        }

        stage('Unit Testing & Coverage') {
            steps {
                dir('src') {
                    sh 'npm run test:cov'
                }
            }

            post {
                always {
                    // Publish LCOV coverage results in Jenkins
                    recordCoverage(
                        tools: [[
                            parser: 'LCOV',
                            pattern: 'src/coverage/lcov.info'
                        ]],
                        sourceDirectories: [[path: 'src']],
                        sourceCodeRetention: 'LAST_BUILD'
                    )
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                dir('src') {
                    withSonarQubeEnv("${SONAR_SERVER_NAME}") {
                        sh 'npm run sonar'
                    }
                }
            }
        }

        stage('SonarQube Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'src/coverage/**',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }

        success {
            echo 'NodeJS Monitoring pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the failed stage.'
        }
    }
}
