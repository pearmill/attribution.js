import Cookies from 'js-cookie'
import * as log from './log'

export default (settings) => {
  const result = {}

  const track = (key) => {
    const value = Cookies.get(key)

    if (value) {
      result[key] = value;
    }
  }

  try {
    settings.trackCookies.filter(key => typeof key === 'string').forEach((key) => {
      if (key.slice(-1) === '*') {
        // `_ga_*` tracks every cookie with a name starting with `_ga_`
        const prefix = key.slice(0, -1)

        Object.keys(Cookies.get())
        .filter(name => name.indexOf(prefix) === 0)
        .forEach(track)
      } else {
        track(key)
      }
    })
  } catch (e) {
    // document.cookie throws when cookies are blocked (e.g. sandboxed iframes)
    log.error('[document.cookie failed]', e);
  }

  return result
}
