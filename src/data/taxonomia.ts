export const categorias = {
  mercado: { nome: "Mercado e Preços", descricao: "Cotações, abate, exportação e importação de ovinos e derivados." },
  producao: { nome: "Produção", descricao: "Manejo, nutrição, sanidade e genética." },
  politica: { nome: "Política e Regulação", descricao: "Normas, sanidade oficial, tarifas e acordos comerciais." },
  tecnologia: { nome: "Tecnologia e Pesquisa", descricao: "Inovação, estudos e novos produtos." },
  eventos: { nome: "Eventos e Feiras", descricao: "Leilões, exposições e congressos." },
  internacional: { nome: "Mercado Mundial", descricao: "Cenário global com impacto no Brasil." },
} as const;

export const escopos = ["brasil", "mundo"] as const;

export const regioes = [
  "sul", "sudeste", "centro-oeste", "nordeste", "norte",
  "oceania", "europa", "asia", "oriente-medio", "africa", "americas",
] as const;

export const produtos = ["carne", "la", "leite", "genetica", "animais-vivos"] as const;

export type CategoriaId = keyof typeof categorias;
export type Escopo = (typeof escopos)[number];
export type Regiao = (typeof regioes)[number];
export type Produto = (typeof produtos)[number];

export const categoriaIds = Object.keys(categorias) as [CategoriaId, ...CategoriaId[]];
