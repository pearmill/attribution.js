import * as attribution from './lib'

// Allow importing in environments without a window, e.g. server-side rendering.
if (typeof window !== 'undefined') {
  window.attribution = attribution;
}

export default attribution
