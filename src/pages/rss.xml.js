import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { url } from '../utils/url';

export async function GET(context) {
  const noticias = (await getCollection('noticias'))
    .sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());

  return rss({
    title: 'Portal Ovinos',
    description: 'Notícias do mercado de ovinos no Brasil e no mundo',
    site: context.site,
    items: noticias.map((n) => ({
      title: n.data.titulo,
      description: n.data.resumo,
      pubDate: n.data.data,
      link: url(`/noticias/${n.id}/`),
    })),
    customData: '<language>pt-br</language>',
  });
}
