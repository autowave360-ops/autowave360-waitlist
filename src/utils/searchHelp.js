const IGNORED = new Set(
  'a an and are be can do does for from get how i in is it me my of on or the there to was what when where which who why will with you your'.split(' '),
)

const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? []

// "payments" -> "payment", "towing" -> "tow", so different forms of a word still match.
const stem = (word) => (word.length > 4 ? word.replace(/(ing|ed|s)$/, '') : word)

/**
 * Finds questions containing every meaningful word of the query (word beginnings count).
 * Matches in the question itself come first.
 * @param {Array<{title: string, content: string, keywords?: string}>} items
 */
export function searchHelp(items, query) {
  const typed = words(query)
  const meaningful = typed.filter((word) => !IGNORED.has(word))
  const terms = (meaningful.length ? meaningful : typed).map(stem)
  if (!terms.length) return []

  const hits = (text) => {
    const candidates = words(text)
    return terms.filter((term) => candidates.some((word) => word.startsWith(term)))
  }

  return items
    .map((item) => ({
      item,
      matched: hits(`${item.title} ${item.content} ${item.keywords ?? ''}`).length,
      inTitle: hits(item.title).length,
    }))
    .filter(({ matched }) => matched === terms.length)
    .sort((a, b) => b.inTitle - a.inTitle)
    .map(({ item }) => item)
}
