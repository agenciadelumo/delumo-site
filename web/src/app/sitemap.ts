import type { MetadataRoute } from 'next';
import { solutions } from '@/data/content';
export const dynamic = 'force-static';
export default function sitemap():MetadataRoute.Sitemap{const base='https://www.delumo.com.br';return ['', '/plataformadelumo', '/sobre','/projetos','/contato','/privacidade','/termos','/sociocastelinho','/sociocastelinho/obra','/sociocastelinho/projetos',...solutions.map(item=>`/solucoes/${item.slug}`)].map((path,index)=>({url:`${base}${path}`,lastModified:new Date('2026-10-14'),changeFrequency:index===0?'weekly':'monthly',priority:index===0?1:.8}));}
