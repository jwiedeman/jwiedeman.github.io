/** The one author entity. /about/ describes it in full; every other page points at it by @id. */
export const AUTHOR = 'Joshua Franklin Wiedeman';
export const author = (site) => {
  const url = new URL('/about/', site).href;
  return { '@type': 'Person', '@id': `${url}#person`, name: AUTHOR, url };
};
