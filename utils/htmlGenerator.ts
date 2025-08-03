
import { AnalysisResult, GroundingSource } from '../types';

const getCssStyles = (): string => {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700&family=Roboto:wght@400;500;700&display=swap');
    
    body {
      font-family: 'Roboto', sans-serif;
      background-color: #f8fafc;
      color: #334155;
      line-height: 1.6;
      margin: 0;
      padding: 2rem;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background-color: #ffffff;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    header, footer {
      text-align: center;
      margin-bottom: 2rem;
    }
    h1, h2, h3, h4 {
      font-family: 'Merriweather', serif;
      color: #1e293b;
    }
    h1 {
      font-size: 2.25rem;
      color: #0d9488;
    }
    h2 {
      font-size: 1.75rem;
      border-bottom: 2px solid #14b8a6;
      padding-bottom: 0.5rem;
      margin-top: 2.5rem;
      margin-bottom: 1.5rem;
    }
    h3 {
      font-size: 1.25rem;
    }
    h4 {
        font-size: 1rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
    }
    a {
      color: #0d9488;
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    .card {
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: 2rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      overflow: hidden;
    }
    .card-header {
      background-color: #f8fafc;
      padding: 1.5rem;
      border-bottom: 1px solid #e2e8f0;
    }
    .card-body {
      padding: 1.5rem;
    }
    .card-section {
        margin-bottom: 1.5rem;
    }
    .card-section:last-child {
        margin-bottom: 0;
    }
    blockquote {
      margin: 0;
      padding: 0.75rem 1rem;
      border-left: 4px solid;
      border-radius: 0 4px 4px 0;
      font-style: italic;
    }
    .error-quote {
      border-color: #ef4444;
      background-color: #fee2e2;
      color: #991b1b;
    }
    .corrected-quote {
      border-color: #22c55e;
      background-color: #dcfce7;
      color: #15803d;
    }
    .explanation {
        color: #475569;
    }
    .meta-info {
        font-size: 0.875rem;
        color: #64748b;
        margin-top: 0.5rem;
    }
    .error-tag {
        display: inline-block;
        background-color: #ffe4e6;
        color: #be123c;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        font-size: 0.875rem;
        font-weight: 500;
        margin-top: 1rem;
    }
    ul {
        list-style-type: disc;
        padding-left: 20px;
    }
    li {
        margin-bottom: 0.5rem;
    }
  `;
};

const generateResultCardHtml = (result: AnalysisResult): string => {
  return `
    <article class="card">
      <header class="card-header">
        <h3>“${result.originalArticleTitle}”</h3>
        <p class="meta-info">Sección: <strong>${result.articleSection}</strong> | Fecha: <strong>${result.publicationDate}</strong></p>
        ${result.sourceUrl ? `<p class="meta-info"><a href="${result.sourceUrl}" target="_blank" rel="noopener noreferrer">Ver fuente original</a></p>` : ''}
        <div class="error-tag">Error: ${result.errorType}</div>
      </header>
      <div class="card-body">
        <div class="card-section">
            <h4>Frase con Error</h4>
            <blockquote class="error-quote">
                ${result.errorSentence}
            </blockquote>
        </div>
        <div class="card-section">
            <h4>Frase Corregida</h4>
            <blockquote class="corrected-quote">
                ${result.correctedSentence}
            </blockquote>
        </div>
        <div class="card-section">
            <h4>Explicación</h4>
            <p class="explanation">${result.briefExplanation}</p>
        </div>
      </div>
    </article>
  `;
};

const generateSourcesHtml = (sources: GroundingSource[]): string => {
  if (sources.length === 0) return '';
  return `
    <section>
      <h2>Fuentes Consultadas</h2>
      <ul>
        ${sources.map(source => `<li><a href="${source.uri}" target="_blank" rel="noopener noreferrer">${source.title || source.uri}</a></li>`).join('')}
      </ul>
    </section>
  `;
};

interface ExportData {
    results: AnalysisResult[];
    sources: GroundingSource[];
    analysisDate: string;
}

export const generateAndDownloadHtml = ({ results, sources, analysisDate }: ExportData): void => {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Análisis Lingüístico - Prensa Libre (${analysisDate})</title>
      <style>${getCssStyles()}</style>
    </head>
    <body>
      <div class="container">
        <header>
          <h1>Análisis Lingüístico de Prensa</h1>
          <p class="meta-info">Análisis de artículos de <strong>Prensa Libre</strong> para la fecha <strong>${analysisDate}</strong></p>
        </header>
        <main>
          <section>
            <h2>Resultados del Análisis</h2>
            ${results.map(generateResultCardHtml).join('')}
          </section>
          ${generateSourcesHtml(sources)}
        </main>
        <footer>
          <p class="meta-info">Reporte generado el ${new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
        </footer>
      </div>
    </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `analisis-prensa-libre-${analysisDate.replace(/\//g, '-')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
