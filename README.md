# Cloud Native Reference Architecture Projects

This repository contains comprehensive technical documentation for cloud-native architectures using **Diagrams as Code** with Mermaid. Each solution is documented with both infrastructure diagrams and detailed execution flows.

## 📚 Documentation Philosophy

This project follows best practices for technical documentation:

1. **Architecture Diagrams** - Infrastructure components and their relationships (what exists)
2. **Execution Flow Diagrams** - Code execution, async flows, and workflow logic (what happens)
3. **Version Controlled** - All diagrams are plain text, reviewable in PRs
4. **Self-Contained** - Each solution has its own folder with complete documentation

## 📁 Available Solutions

### [CI/CD AWS Orchestration](cicd-aws-orchestration/)

Complete documentation for a Bitbucket-integrated CI/CD pipeline using AWS services.

**Diagrams:**
- [Architecture Overview](cicd-aws-orchestration/diagrams/cicd-aws-orchestration.png) - Infrastructure components and flow
- [Webhook Flow](cicd-aws-orchestration/diagrams/execution-flow-webhook.png) - Bitbucket webhook to Step Functions
- [Lambda Processing](cicd-aws-orchestration/diagrams/execution-flow-lambda-processing.png) - Lambda function logic
- [State Machine](cicd-aws-orchestration/diagrams/execution-flow-state-machine.png) - Step Functions workflow
- [ECS Task Execution](cicd-aws-orchestration/diagrams/execution-flow-ecs-task.png) - Container execution details

**Key Components:**
- Bitbucket repository with YAML pipeline definitions
- API Gateway webhook endpoint with HMAC verification
- Lambda functions in VPC with SQS integration
- Step Functions with dynamic map capability
- ECS Fargate tasks in VPC for pipeline execution

**[📖 Read Full Documentation →](cicd-aws-orchestration/README.md)**

---

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Generate All Diagrams
```bash
npm run generate:all
```

### Generate Individual Diagrams
```bash
npm run generate:cicd         # Architecture overview
npm run generate:webhook      # Webhook flow
npm run generate:lambda       # Lambda processing
npm run generate:statemachine # Step Functions
npm run generate:ecs          # ECS task execution
```

### Generate Any Diagram
```bash
./generate.sh <input.mmd> <output.png>
# or
node generate-diagram.js <input.mmd> <output.png>
```

## 📐 Diagram Types Used

This project uses multiple Mermaid diagram types:

| Type | Use Case | Syntax |
|------|----------|--------|
| **Architecture** | Infrastructure components & relationships | `architecture-beta` |
| **Sequence** | Async flows, API calls, interactions | `sequenceDiagram` |
| **Flowchart** | Decision logic, processing steps | `flowchart TD` |
| **State** | State machines, workflow states | `stateDiagram-v2` |

## 📁 Project Structure

```
.
├── README.md                          # This file
├── cicd-aws-orchestration/           # CI/CD solution documentation
│   ├── README.md                     # Complete solution guide
│   ├── cicd-aws-orchestration.mmd   # Architecture diagram source
│   ├── execution-flow-*.mmd         # Execution flow sources
│   └── diagrams/                     # Generated PNGs
│       ├── cicd-aws-orchestration.png
│       ├── execution-flow-webhook.png
│       ├── execution-flow-lambda-processing.png
│       ├── execution-flow-state-machine.png
│       └── execution-flow-ecs-task.png
├── generate-diagram.js               # Diagram generator
├── generate.sh                       # Generation script
├── mermaid-config.json              # Mermaid configuration
└── package.json                      # Dependencies and scripts
```

## 📝 Adding New Solutions

To document a new architecture:

1. **Create a solution folder:**
   ```bash
   mkdir my-solution
   mkdir my-solution/diagrams
   ```

2. **Add diagram sources:**
   - Create `.mmd` files for your architecture and flows
   - Use appropriate diagram types (architecture, sequence, flowchart, state)

3. **Add documentation:**
   - Create `my-solution/README.md` with complete details
   - Document architecture, execution flows, and usage

4. **Update npm scripts:**
   - Add generation commands to `package.json`

5. **Update main README:**
   - Add your solution to the "Available Solutions" section

## 🛠️ Technologies

- **[Mermaid](https://mermaid.js.org/)** - Diagram generation from text
- **[Iconify](https://icones.js.org/)** - Icon packs (AWS logos)
- **[Puppeteer](https://pptr.dev/)** - Headless browser rendering

## 📚 Resources

- [Mermaid Documentation](https://mermaid.js.org/)
- [Architecture Diagrams](https://mermaid.js.org/syntax/architecture.html)
- [Sequence Diagrams](https://mermaid.js.org/syntax/sequenceDiagram.html)
- [Flowcharts](https://mermaid.js.org/syntax/flowchart.html)
- [State Diagrams](https://mermaid.js.org/syntax/stateDiagram.html)
- [AWS Icons on Iconify](https://icones.js.org/collection/logos?s=aws)
- [Mermaid Icon Configuration](https://mermaid.js.org/config/icons.html)

