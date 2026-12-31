const decode = (raw) => {
  try {
    return decodeURIComponent(raw.replace(/\+/g, ' '))
  } catch (e) {
    // Malformed encoding (e.g. `%zz`), keep the value as it is in the URL
    return raw
  }
}

// Finds the tracked name for a key. Some ad platforms change the case of
// parameter names (e.g. `ScCID` for `ScCid`), so fall back to ignoring it.
const trackedName = (names, key) => {
  if (names.indexOf(key) >= 0) {
    return key
  }

  return names.filter(name => name.toLowerCase() === key.toLowerCase())[0]
}

export default (settings) => {
  const result = {}

  window.location.search.substring(1)
  .split('&')
  .forEach((param) => {
    const index = param.indexOf('=')
    const key = decode(index < 0 ? param : param.slice(0, index))
    const name = trackedName(settings.trackQueryParameters, key)

    if (name) {
      result[name] = index < 0 ? '' : decode(param.slice(index + 1))
    }
  });

  return result
}
