# Cloud Native Reference Architecture Projects

This repository contains cloud architecture diagrams and CI/CD workflow visualizations for cloud-native applications.

## 📐 Available Diagrams

### Architecture Diagram
**File:** [architecture-diagram.mmd](architecture-diagram.mmd) → [diagrams/architecture-diagram.png](diagrams/architecture-diagram.png)

Cloud architecture showing AWS services with:
- **API Group** (Lambda)
  - Database (Aurora)
  - Storage (Glacier, S3)
  - Server (EC2)

### CI/CD Flow Diagram
**File:** [ci-cd-flow.drawio](ci-cd-flow.drawio)

Visual representation of the CI/CD workflow:
- Developer → Git Repo (Push)
- Git Repo → API Gateway (Webhook)
- API Gateway → Step Functions
- Step Functions → ECS Fargate

You can open this file with [draw.io](https://app.diagrams.net/) to view or edit.

## 🚀 Generating Diagrams

### Prerequisites
```bash
npm install
```

### Generate Architecture Diagram

**Using the shell script (easiest):**
```bash
./generate.sh
```

**Using npm:**
```bash
npm run diagram              # Generate and open diagram
npm run generate:arch        # Generate architecture diagram
```

**Custom input/output:**
```bash
./generate.sh input.mmd diagrams/output.png
node generate-diagram.js input.mmd diagrams/output.png
```

### How It Works

The diagram generator:
1. Reads Mermaid diagram definitions (`.mmd` files)
2. Registers AWS logos from Iconify icon packs
3. Renders diagrams using Puppeteer (headless browser)
4. Outputs high-quality PNG images to `diagrams/`

## 📝 Editing Diagrams

### Mermaid Diagrams
Edit the `.mmd` files directly. The architecture diagram uses:
- **Syntax:** `architecture-beta` (Mermaid v11+)
- **Icons:** AWS service logos via `logos:aws-*` prefix
- **Available icons:** Browse at [icones.js.org](https://icones.js.org/)

Example:
```mermaid
architecture-beta
    group api(logos:aws-lambda)[API]
    service db(logos:aws-aurora)[Database] in api
```

### Draw.io Diagrams
Open `.drawio` files in [draw.io](https://app.diagrams.net/) or the VS Code Draw.io extension.

## 📁 Project Structure

```
.
├── README.md                    # This file
├── architecture-diagram.mmd     # Mermaid architecture definition
├── ci-cd-flow.drawio           # Draw.io CI/CD workflow
├── diagrams/                    # Generated diagram outputs
│   └── architecture-diagram.png
├── generate-diagram.js          # Node.js diagram generator
├── generate.sh                  # Shell script wrapper
├── mermaid-config.json         # Mermaid configuration
└── package.json                 # Dependencies and scripts
```

## 🔧 Configuration

### Mermaid
Edit `mermaid-config.json` or modify theme settings in `generate-diagram.js`:
```javascript
mermaid.initialize({ 
  theme: 'default', // or 'dark', 'forest', 'neutral'
  securityLevel: 'loose'
});
```

### Image Quality
Adjust resolution in `generate-diagram.js`:
```javascript
deviceScaleFactor: 2  // Increase for higher resolution
```

## 🛠️ Technologies

- **[Mermaid](https://mermaid.js.org/)** - Diagram generation from text
- **[Iconify](https://icones.js.org/)** - Icon packs (AWS logos)
- **[Puppeteer](https://pptr.dev/)** - Headless browser rendering
- **[Draw.io](https://app.diagrams.net/)** - Visual diagram editor

## 📚 Resources

- [Mermaid Architecture Diagrams](https://mermaid.js.org/syntax/architecture.html)
- [Mermaid Icon Configuration](https://mermaid.js.org/config/icons.html)
- [AWS Icons on Iconify](https://icones.js.org/collection/logos?s=aws)
- [Draw.io Documentation](https://www.drawio.com/doc/)
