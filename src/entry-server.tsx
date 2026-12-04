import { renderToString } from 'react-dom/server';
import { StrictMode } from 'react';
import App from './App';
export { buildHead, buildRobots, buildSitemap, buildLlmsTxt, buildManifest } from './seo';

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
