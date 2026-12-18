/* Pure filtering helpers: usable in both the browser and Node tests. */
(function (root) {
  'use strict';

  function normalise(text) {
    return String(text == null ? '' : text).trim().toLocaleLowerCase();
  }

  function matchesQuery(item, query) {
    const needle = normalise(query);
    if (!needle) return true;
    const searchable = [item.title, item.domain, ...(Array.isArray(item.skills) ? item.skills : [])];
    return searchable.some((value) => normalise(value).includes(needle));
  }

  function filterInternships(list, filters) {
    const options = filters || {};
    const query = options.query;
    const domain = normalise(options.domain || 'all');
    const mode = normalise(options.mode || 'all');
    return (Array.isArray(list) ? list : []).filter((item) => {
      const domainMatches = domain === 'all' || normalise(item.domain) === domain;
      const modeMatches = mode === 'all' || normalise(item.mode) === mode;
      return domainMatches && modeMatches && matchesQuery(item, query);
    });
  }

  function uniqueValues(list, key) {
    return [...new Set((Array.isArray(list) ? list : [])
      .map((item) => item && item[key])
      .filter((value) => typeof value === 'string' && value.trim()))]
      .sort((a, b) => a.localeCompare(b));
  }

  function countLabel(n) {
    const count = Number(n) || 0;
    return `${count} ${count === 1 ? 'internship' : 'internships'}`;
  }

  const api = { normalise, matchesQuery, filterInternships, uniqueValues, countLabel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Board = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
