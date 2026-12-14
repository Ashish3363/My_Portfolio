// Used only at build time: renders the page to plain HTML so search engines
// and link previews can read the content without running JavaScript.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render() {
  return renderToString(<App />);
}
