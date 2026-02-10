# Documentation Guide: How to Use These Diagrams

## Overview

This project uses a **layered documentation approach** combining infrastructure architecture with detailed execution flows. This guide explains how to use and navigate these diagrams together.

## Diagram Layers

### Layer 1: Infrastructure Architecture
**File:** `cicd-aws-orchestration.mmd`

This is your **starting point** - it shows WHAT exists in your infrastructure:
- Source Control (Bitbucket)
- Platform components (API Gateway, Lambda in VPC, Step Functions)
- Client/Compute layer (VPC with ECS Fargate and Tasks)

**Use this when:**
- Onboarding new team members
- Planning infrastructure changes
- Discussing high-level architecture
- Creating AWS diagrams for stakeholders

### Layer 2: Execution Flow Documentation

These diagrams show HOW code executes within the architecture. Read them in order:

#### 1. Webhook to State Machine (`execution-flow-webhook.mmd`)
**Diagram Type:** Sequence Diagram

**Shows:** The complete async flow from code commit to workflow execution
- Webhook event emission
- HMAC verification
- Lambda routing via SQS
- YAML parsing and processing
- DynamoDB updates
- State machine initialization

**Use this when:**
- Debugging webhook issues
- Understanding the async flow
- Troubleshooting SQS message processing
- Explaining the entry point of the system

#### 2. Lambda Processing Logic (`execution-flow-lambda-processing.mmd`)
**Diagram Type:** Flowchart

**Shows:** What happens inside the Lambda function
- Context object routing
- URI pattern matching (`*/module/function`)
- YAML parsing (Pipeline + Values)
- JSON state machine contract generation
- Dynamic ECS Task Definition creation

**Use this when:**
- Understanding Lambda function logic
- Debugging YAML parsing issues
- Modifying routing logic
- Understanding Task Definition generation

#### 3. Step Functions State Machine (`execution-flow-state-machine.mmd`)
**Diagram Type:** State Diagram

**Shows:** The workflow orchestration logic
- Dynamic map capability
- Parallel vs Sequential execution
- Return code validation
- Dependency preservation
- Error handling

**Use this when:**
- Understanding pipeline orchestration
- Debugging workflow failures
- Modifying execution order
- Understanding parallel execution

#### 4. ECS Task Execution (`execution-flow-ecs-task.mmd`)
**Diagram Type:** Sequence Diagram

**Shows:** Individual pipeline execution within ECS
- Container startup
- Python binary execution
- YAML build step parsing
- Integration execution (Terraform/CDK/APIs)
- Return code propagation

**Use this when:**
- Debugging task failures
- Understanding build step execution
- Troubleshooting integration issues
- Modifying task execution logic

## Reading Path by Use Case

### For New Developers
1. Start with `cicd-aws-orchestration.mmd` (infrastructure overview)
2. Read `execution-flow-webhook.mmd` (understand the entry point)
3. Review `execution-flow-lambda-processing.mmd` (see what Lambda does)
4. Study `execution-flow-state-machine.mmd` (workflow orchestration)
5. Examine `execution-flow-ecs-task.mmd` (task execution details)

### For Debugging a Failed Pipeline
1. Check `execution-flow-webhook.mmd` - Did the webhook trigger correctly?
2. Check `execution-flow-lambda-processing.mmd` - Did YAML parse correctly?
3. Check `execution-flow-state-machine.mmd` - Did the state machine fail?
4. Check `execution-flow-ecs-task.mmd` - Which task failed and why?

### For Infrastructure Changes
1. Review `cicd-aws-orchestration.mmd` - What needs to change?
2. Consider impact on `execution-flow-webhook.mmd` - Does routing change?
3. Update relevant execution flows as needed

### For Code Changes
1. Identify which Lambda/Task is affected
2. Update the corresponding execution flow diagram
3. Review impact on state machine flow

## Best Practices

### Keeping Diagrams Updated
- Update diagrams **before** or **during** code changes
- Include diagram updates in your pull requests
- Review diagram changes as part of code review

### Using in Documentation
- Link to specific diagrams from your code comments
- Reference diagram sections in your README
- Include diagrams in your onboarding materials

### Collaboration
- Use diagrams in design discussions
- Update diagrams during architecture reviews
- Share diagrams with stakeholders (export PNGs)

## Mermaid Diagram Types Used

| Diagram Type | Best For | Example Files |
|--------------|----------|---------------|
| **Architecture** | Infrastructure components & relationships | `cicd-aws-orchestration.mmd` |
| **Sequence** | Async flows, API calls, component interactions | `execution-flow-webhook.mmd`, `execution-flow-ecs-task.mmd` |
| **Flowchart** | Decision logic, processing steps | `execution-flow-lambda-processing.mmd` |
| **State** | State machines, workflow states | `execution-flow-state-machine.mmd` |

## Resources

- [Mermaid Documentation](https://mermaid.js.org/)
- [Sequence Diagrams](https://mermaid.js.org/syntax/sequenceDiagram.html)
- [Flowcharts](https://mermaid.js.org/syntax/flowchart.html)
- [State Diagrams](https://mermaid.js.org/syntax/stateDiagram.html)
- [Architecture Diagrams](https://mermaid.js.org/syntax/architecture.html)

## Quick Reference

**Generate all diagrams:**
```bash
npm run generate:all
```

**Generate specific diagram:**
```bash
npm run generate:cicd         # Infrastructure
npm run generate:webhook      # Webhook flow
npm run generate:lambda       # Lambda logic
npm run generate:statemachine # Step Functions
npm run generate:ecs          # ECS execution
```

**View diagram sources:**
All `.mmd` files are plain text and can be edited directly in any text editor.
