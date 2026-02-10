#!/usr/bin/env node

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function generateDiagram() {
  const diagramFile = process.argv[2] || 'architecture-diagram.mmd';
  const outputFile = process.argv[3] || 'architecture-diagram.png';
  
  console.log(`Reading diagram from: ${diagramFile}`);
  const diagramContent = fs.readFileSync(diagramFile, 'utf8');
  
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      margin: 0;
      padding: 20px;
      background: white;
    }
    #diagram {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  </style>
</head>
<body>
  <div id="diagram"></div>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    
    // Register the logos icon pack
    mermaid.registerIconPacks([
      {
        name: 'logos',
        loader: () =>
          fetch('https://unpkg.com/@iconify-json/logos@1/icons.json')
            .then((res) => res.json()),
      },
    ]);
    
    // Initialize mermaid
    mermaid.initialize({ 
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose'
    });
    
    // Render the diagram
    const diagramDefinition = \`${diagramContent.replace(/`/g, '\\`')}\`;
    
    try {
      const { svg } = await mermaid.render('generatedDiagram', diagramDefinition);
      document.getElementById('diagram').innerHTML = svg;
      window.diagramReady = true;
    } catch (error) {
      console.error('Error rendering diagram:', error);
      document.body.innerHTML = '<pre>' + error.toString() + '</pre>';
      window.diagramError = error;
    }
  </script>
</body>
</html>
  `;
  
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    
    // Set viewport for better rendering
    await page.setViewport({
      width: 1920,
      height: 1080,
      deviceScaleFactor: 2
    });
    
    // Load the HTML
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    // Wait for the diagram to be rendered
    console.log('Waiting for diagram to render...');
    await page.waitForFunction(
      () => window.diagramReady === true || window.diagramError !== undefined,
      { timeout: 30000 }
    );
    
    // Check if there was an error
    const hadError = await page.evaluate(() => window.diagramError !== undefined);
    if (hadError) {
      const error = await page.evaluate(() => window.diagramError);
      throw new Error(`Diagram rendering failed: ${error}`);
    }
    
    // Get the dimensions of the SVG
    const dimensions = await page.evaluate(() => {
      const svg = document.querySelector('#diagram svg');
      if (!svg) return null;
      const bbox = svg.getBBox();
      return {
        width: Math.ceil(bbox.width + 40),
        height: Math.ceil(bbox.height + 40)
      };
    });
    
    if (!dimensions) {
      throw new Error('Could not find rendered diagram');
    }
    
    console.log(`Diagram dimensions: ${dimensions.width}x${dimensions.height}`);
    
    // Take screenshot of just the diagram
    const element = await page.$('#diagram');
    await element.screenshot({
      path: outputFile,
      omitBackground: false
    });
    
    console.log(`✅ Diagram generated successfully: ${outputFile}`);
  } catch (error) {
    console.error('❌ Error generating diagram:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

generateDiagram().catch(error => {
  console.error('Failed to generate diagram:', error);
  process.exit(1);
});
