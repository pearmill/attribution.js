import queryParameters from './queryParameters'
import cookieParameters from './cookieParameters'
import * as visitParameters from './visitParameters'
import * as networks from './networks'
import log from './log'

let trackingSettings = {
  localStorageName: '_attrbjs',
  limitVisits: 5,
  trackQueryParameters: [
    ...networks.utmParameters,
    ...networks.clickIdParameters,
    ...networks.organicClickIdParameters,
    ...networks.otherParameters
  ],
  clickIdParameters: networks.clickIdParameters,
  organicClickIdParameters: networks.organicClickIdParameters,
  trackCookies: networks.cookies,
  trackReferrer: true,
  ignoreVisitsWithoutUTMParameters: true,
  saveOrganicClickIds: false,
  visitFilterFunction: null, // Only accept visits if this function returns true
  debug: false
}

let thisVisit = null

export const save = () => {
  // Nothing to track outside of a browser (e.g. server-side rendering)
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return
  }

  // Set cookie data
  const previousVisits = visitParameters.get(trackingSettings)
  thisVisit = {
    time: (new Date()).toUTCString(),
    query: queryParameters(trackingSettings),
    cookies: cookieParameters(trackingSettings),
    page: window.location.href
  }

  if (trackingSettings.trackReferrer) {
    thisVisit.referrer = document.referrer
  }

  if (trackingSettings.ignoreVisitsWithoutUTMParameters) {
    const clickIds = [
      ...(trackingSettings.clickIdParameters || []),
      ...((trackingSettings.saveOrganicClickIds && trackingSettings.organicClickIdParameters) || [])
    ].map(name => String(name).toLowerCase())
    let shouldIgnore = true

    Object.keys((thisVisit.query || {})).forEach(key => {
      const isClickId = clickIds.indexOf(key.toLowerCase()) >= 0

      if (/utm/i.test(key) || (isClickId && thisVisit.query[key])) {
        shouldIgnore = false
      }
    })

    if (shouldIgnore) {
      log('Ignoring visit, no UTM parameters or click IDs found.');
      return
    }
  }

  if (trackingSettings.visitFilterFunction) {
    if (!trackingSettings.visitFilterFunction(thisVisit)) {
      log('Ignoring visit, visitFilterFunction returned falsey.');
      return
    }
  }

  let visits = [
    ...previousVisits,
    thisVisit
  ].filter(t => !!t)

  const limit = trackingSettings.limitVisits

  if (visits.length > limit) {
    // Keep the first visit, and fill what's left of the limit with the latest ones
    visits = [ visits[0], ...(limit >= 2 ? visits.slice(1 - limit) : []) ]
  }

  visitParameters.set(trackingSettings, visits)

  return thisVisit
}

export const settings = (options) => {
  if (options) {
    trackingSettings = {
      ...trackingSettings,
      ...options
    }
  }

  return trackingSettings
}

export const params = () => {
  if (!thisVisit) {
    save()
  }

  return thisVisit
}

export const firstClickParams = () => {
  const visits = visitParameters.get(trackingSettings)

    return visits[0]
}

export const historicalParams = () => {
  return visitParameters.get(trackingSettings)
}
