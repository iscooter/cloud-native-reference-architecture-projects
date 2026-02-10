#!/bin/bash

# Simple script to generate Mermaid diagram with AWS logos

DIAGRAM_FILE="${1:-cicd-aws-orchestration/cicd-aws-orchestration.mmd}"
OUTPUT_FILE="${2:-cicd-aws-orchestration/diagrams/cicd-aws-orchestration.png}"

# Ensure diagrams directory exists
mkdir -p "$(dirname "$OUTPUT_FILE")"

echo "🚀 Generating Mermaid diagram with AWS logos..."
echo "   Input:  $DIAGRAM_FILE"
echo "   Output: $OUTPUT_FILE"
echo ""

node generate-diagram.js "$DIAGRAM_FILE" "$OUTPUT_FILE"

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Success! Opening diagram..."
    open "$OUTPUT_FILE"
else
    echo ""
    echo "❌ Failed to generate diagram"
    exit 1
fi
