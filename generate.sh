#!/bin/bash

# Simple script to generate Mermaid diagram with AWS logos

DIAGRAM_FILE="${1:-architecture-diagram.mmd}"
OUTPUT_FILE="${2:-diagrams/architecture-diagram.png}"

# Ensure diagrams directory exists
mkdir -p diagrams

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
