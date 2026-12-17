export interface DocPage { id: string; book: string; rel: string; shelf: string; path: string; title: string; summary: string; status?: 'imported' | 'reviewed'; checked?: string | Date; sources?: string[]; applies_to?: string; order?: number; error?: string; links: string[]; group?: string; terms?: string[] }
export interface Fact { value: string | number; source?: string; checked?: string }
export interface Book { id: string; kind: 'platform' | 'concept'; name: string; category: string; status: 'active' | 'sunset' | 'dead'; summary: string; owner?: string; launched?: string | number; ended?: string | number; successor?: string; aliases?: string[]; website?: string; docs?: string; facts: Record<string, Fact | string>; pages: DocPage[]; error?: string; autolink?: boolean; groups?: string[] }
export interface DocsIndex { books: Map<string, Book>; pages: Map<string, DocPage>; pairsByTool: Map<string, DocPage[]>; predecessors: Map<string, string[]>; backlinks: Map<string, DocPage[]> }
export const DOCS_DIR: string;
export const SHELVES: [string, string][];
export const CONCEPT_SHELF: string;
export const CATEGORIES: Record<string, string>;
export const STATUSES: string[];
export function parseDoc(raw: string, where?: string): { data: Record<string, any>; body: string };
export function getDocs(): DocsIndex;
export function docUrl(id: string): string;
export function resolveDocLink(target: string, where: string): string;
export function resolveFact(ref: string, where: string): string;
export function renderDoc(page: DocPage): { html: string; headings: { depth: number; slug: string; text: string }[] };
export function shelvesOf(book: Book): { id: string; label: string; pages: DocPage[] }[];
export function neighbors(page: DocPage): { prev?: DocPage; next?: DocPage };
export function elsewhere(page: DocPage): { name: string; page: DocPage }[];
export function lineage(book: Book): Book[];
