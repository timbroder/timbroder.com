/**
 * Stands in for domutils 3, which has security problems that are only fixed
 * in 4.1.0 (GHSA-67qx-9g9r-35qr, GHSA-qx47-vpjg-465w).
 *
 * cheerio 1.2 and svgo 4.1 ask for domutils 3, and break with plain domutils 4
 * because it no longer passes on these helpers from domhandler. This is
 * domutils 4 with the helpers put back.
 *
 * Once cheerio and svgo have releases that use domutils 4, delete this folder
 * and the `domutils` entries in package.json.
 */
export * from 'domutils-4'
export {
  hasChildren,
  isCDATA,
  isComment,
  isDocument,
  isTag,
  isText,
} from 'domhandler'
