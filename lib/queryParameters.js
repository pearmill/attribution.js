const decode = (raw) => {
  try {
    return decodeURIComponent(raw.replace(/\+/g, ' '))
  } catch (e) {
    // Malformed encoding (e.g. `%zz`), keep the value as it is in the URL
    return raw
  }
}

export default (settings) => {
  const result = {}

  window.location.search.substring(1)
  .split('&')
  .forEach((param) => {
    const index = param.indexOf('=')
    const key = decode(index < 0 ? param : param.slice(0, index))

    if (settings.trackQueryParameters.indexOf(key) >= 0) {
      result[key] = index < 0 ? '' : decode(param.slice(index + 1))
    }
  });

  return result
}
