const decode = (raw) => {
  try {
    return decodeURIComponent(raw.replace(/\+/g, ' '))
  } catch (e) {
    // Malformed encoding (e.g. `%zz`), keep the value as it is in the URL
    return raw
  }
}

export default (settings) => {
  const names = settings.trackQueryParameters
  const result = {}
  const exact = {}

  window.location.search.substring(1)
  .split('&')
  .forEach((param) => {
    const index = param.indexOf('=')
    const key = decode(index < 0 ? param : param.slice(0, index))
    const value = index < 0 ? '' : decode(param.slice(index + 1))

    if (names.indexOf(key) >= 0) {
      result[key] = value
      exact[key] = true
      return
    }

    // Some ad platforms change the case of names (e.g. `ScCID` for `ScCid`).
    // Accept those too, unless the URL also has the name as it's listed.
    const name = names.filter(n => String(n).toLowerCase() === key.toLowerCase())[0]

    if (name && !exact[name]) {
      result[name] = value
    }
  });

  return result
}
