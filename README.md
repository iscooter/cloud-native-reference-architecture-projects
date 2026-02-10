# cloud-native-reference-architecture-projects

## CI/CD Flow Diagram

The `ci-cd-flow.drawio` file contains a visual representation of the CI/CD workflow:

**Flow:**
- Developer → Git Repo (Push)
- Git Repo → API Gateway (Webhook)
- API Gateway → Step Functions
- Step Functions → ECS Fargate

You can open this file with [draw.io](https://app.diagrams.net/) to view or edit the diagram.