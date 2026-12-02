// Markdown links to other sites open in a new tab, like the hand-written links in the page templates.
// A plugin for Astro's Markdown processor (Sätteri): it runs on the HTML tree built from every Markdown file.
/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins']} */
export const externalLinks = [
  {
    name: 'external-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        if (/^https?:\/\//.test(String(node.properties?.href ?? ''))) {
          ctx.setProperty(node, 'target', '_blank');
          ctx.setProperty(node, 'rel', ['noopener']);
        }
      },
    },
  },
];
