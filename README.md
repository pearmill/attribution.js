# Attribution.js

Attribution.js automatically collects and stores marketing channel data into localStorage, and makes it available via a simple to use API to be used in internal and external analytics tools.

Attribution.js is open source and powers our attribution and lead scoring tools at [Pearmill](https://pearmill.com?utm_campaign=attribution-js&utm_source=open-source&utm_medium=github), a software-powered advertising growth studio.

You can read [this short background story](https://github.com/pearmill/attribution.js/#background) about why we've developed this and what problem it solves.

Specifically, this library, tracks all UTM parameters (`utm_campaign`, `utm_source`, etc.) as well as a few key cookies (`_fbp`, `_fbc` from Facebook, `_ga` from GA, etc.) and saves them to localStorage. You can then retrieve them and pass them along as part of user actions to your internal or external analytics tools.

## Getting started

The easiest way to get started is to embed the script onto every page of your website, and retrieve the data when the user is making an action to retrieve the latest attribution data.

### Install

If you have a single-page web-app, you can use the package:

```bash
npm install @pearmill/attribution.js

# Or if you're using Yarn
yarn add @pearmill/attribution.js
```

## Embed

Alternatively, you can embed the script by copy pasting the code below:

```javascript
!function(){"use strict";var e={d:function(t,r){for(var n in r)e.o(r,n)&&!e.o(t,n)&&Object.defineProperty(t,n,{enumerable:!0,get:r[n]})},o:function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r:function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},dn:function(e){var t=Object.getOwnPropertyDescriptor(e,"name");(!t||!t.writable&&t.configurable)&&Object.defineProperty(e,"name",{value:"default",configurable:!0})}},t={};e.r(t),e.d(t,{firstClickParams:function(){return O},historicalParams:function(){return S},params:function(){return h},save:function(){return w},settings:function(){return _}});var r=function(e){try{return decodeURIComponent(e.replace(/\+/g," "))}catch(t){return e}},n=function(e){var t={};return window.location.search.substring(1).split("&").forEach(function(n){var o=n.indexOf("="),i=r(o<0?n:n.slice(0,o));e.trackQueryParameters.indexOf(i)>=0&&(t[i]=o<0?"":r(n.slice(o+1)))}),t};function o(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)"__proto__"!==n&&(e[n]=r[n])}return e}e.dn(n);var i=function e(t,r){function n(e,n,i){if("undefined"!=typeof document){"number"==typeof(i=o({},r,i)).expires&&(i.expires=new Date(Date.now()+864e5*i.expires)),i.expires&&(i.expires=i.expires.toUTCString()),e=encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var c="";for(var a in i)i[a]&&(c+="; "+a,!0!==i[a]&&(c+="="+i[a].split(";")[0]));return document.cookie=e+"="+t.write(n,e)+c}}return Object.create({set:n,get:function(e){if("undefined"!=typeof document&&(!arguments.length||e)){for(var r=document.cookie?document.cookie.split("; "):[],n={},o=0;o<r.length;o++){var i=r[o].split("="),c=i.slice(1).join("=");try{var a=decodeURIComponent(i[0]);if(a in n||(n[a]=t.read(c,a)),e===a)break}catch(e){}}return e?n[e]:n}},remove:function(e,t){n(e,"",o({},t,{expires:-1}))},withAttributes:function(t){return e(this.converter,o({},this.attributes,t))},withConverter:function(t){return e(o({},this.converter,t),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(t)}})}({read:function(e){return'"'===e[0]&&(e=e.slice(1,-1)),e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(e){return encodeURIComponent(e).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"}),c=function(){if("undefined"!=typeof window&&window.attribution&&window.attribution.settings&&window.attribution.settings().debug){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];console.log.apply(console.log,["[Attribution.js]"].concat(t))}};e.dn(c);var a=function(){for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];console.error.apply(console.error,["[Attribution.js]"].concat(t))},u=function(e){var t={},r=function(e){var r=i.get(e);r&&(t[e]=r)};try{e.trackCookies.forEach(function(e){if("*"===e.slice(-1)){var t=e.slice(0,-1);Object.keys(i.get()).filter(function(e){return 0===e.indexOf(t)}).forEach(r)}else r(e)})}catch(e){a("[document.cookie failed]",e)}return t};e.dn(u);var f=function(e){if("undefined"==typeof window)return[];try{var t=localStorage.getItem(e.localStorageName),r=JSON.parse(t);return Array.isArray(r)?r:[]}catch(e){return a("[localStorage.getItem + parse failed]",e),[]}};function l(e){return l="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},l(e)}function s(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function p(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?s(Object(r),!0).forEach(function(t){d(e,t,r[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}function d(e,t,r){return(t=function(e){var t=m(e,"string");return"symbol"==l(t)?t:t+""}(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function m(e,t){if("object"!=l(e)&&"function"!=typeof e||!e)return e;for(var r,n,o=m.call,i="undefined"!=typeof Symbol&&null!=(r=e[Symbol.toPrimitive]),c=i?1:2;c--;)if((i||"function"==typeof(r="string"===t==!c?e.valueOf:e.toString))&&("object"!=l(n=i?o.call(r,e,t||"default"):o.call(r,e))&&"function"!=typeof n||!n))return n;throw new TypeError(i?"@@toPrimitive must return a primitive value.":"Cannot convert object to primitive value")}function y(e){var t=function(e){var t="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(Array.isArray(e)&&(null==t||t===("undefined"!=typeof Symbol&&[][Symbol.iterator])||t===[]["@@iterator"]))return e;if(null!=t){for(var r,n=[],o=t.call(e);!(r=o.next()).done;)n.push(r.value);return n}}(e);return t===e?b(e):t||function(e,t){if(e){if("string"==typeof e)return b(e,t);var r={}.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?b(e,t):void 0}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function b(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var v={localStorageName:"_attrbjs",limitVisits:5,trackQueryParameters:["utm_campaign","utm_medium","utm_source","utm_content","utm_term","ref","fbclid"],trackCookies:["_fbc","_fbp","_ga","_gid","__utma","__utmb","__utmc","__utmz","__utmv","__utmx","__utmxx","_gaexp","_opt_awcid","_opt_awmid","_opt_awgid","_opt_awkid","_opt_utmc"],trackReferrer:!0,ignoreVisitsWithoutUTMParameters:!0,visitFilterFunction:null,debug:!1},g=null,w=function(){if("undefined"!=typeof window&&"undefined"!=typeof document){var e=f(v);if(g={time:(new Date).toUTCString(),query:n(v),cookies:u(v),page:window.location.href},v.trackReferrer&&(g.referrer=document.referrer),v.ignoreVisitsWithoutUTMParameters){var t=!0;if(Object.keys(g.query||{}).forEach(function(e){/utm/i.test(e)&&(t=!1)}),t)return void c("Ignoring visit, no UTM parameters found.")}if(!v.visitFilterFunction||v.visitFilterFunction(g)){var r=[].concat(y(e),[g]).filter(function(e){return!!e}),o=v.limitVisits;return r.length>o&&(r=[r[0]].concat(y(o>=2?r.slice(1-o):[]))),function(e,t){try{var r=JSON.stringify(t);localStorage.setItem(e.localStorageName,r)}catch(e){a("[localStorage.setItem + parse failed]",e)}}(v,r),g}c("Ignoring visit, visitFilterFunction returned falsey.")}},_=function(e){return e&&(v=p(p({},v),e)),v},h=function(){return g||w(),g},O=function(){return f(v)[0]},S=function(){return f(v)};"undefined"!=typeof window&&(window.attribution=t)}();

attribution.save();
```

This automatically calls the [attribution.save()](https://github.com/pearmill/attribution.js/blob/master/API.md#save) function (in the last line). If you're modifying the settings, call the [attribution.settings()](https://github.com/pearmill/attribution.js/blob/master/API.md#settings) function before the [attribution.save()](https://github.com/pearmill/attribution.js/blob/master/API.md#save) call.

## Usage

In order to actually track a visit, you are to call [attribution.save()](https://github.com/pearmill/attribution.js/blob/master/API.md#save) function.

You can control the parameters the module saves, and how it tracks visits using the [attribution.settings()](https://github.com/pearmill/attribution.js/blob/master/API.md#settings) function.

### Example

Here's an example usage alongside Segment:

```javascript
const params = attribution.save();

Segment.track('Sign Up', {
  ...params.query
});

```

* * *

# Background

If you've ever been part of a sophisticated performance marketing team, you'll know that they are focused on understanding which channels and campaigns are performing better than the others in order to focus their time and attention in optimizing them. This is called marketing channel attribution.

Plenty of analytics tools like Google Analytics, Mixpanel, and Amplitude have done a decent job at simplifying common attribution problems. However, this has lead to it being impossible to match data across multiple analytics tools to first-party channel data or internal data. They're either using black-box fingerprinting, or their attribution-models aren't able to be modified to the use-case of the team.

At [Pearmill](https://pearmill.com?utm_campaign=attribution-js&utm_source=open-source&utm_medium=github) – we help companies grow through paid digital advertising (like Facebook, Google, etc.), and we'd like to be sure that the budget we're spending on each campaign, ad set, or singular ad has a positive return on investment.

In order to completely trust that we're doing a good job, we've written our own tools to ensure our ad-spend is efficient. As we grow, we've realized that we can't help every company with our services – so we've decided to open source some of our internal tooling in order to help teams become as sophisticated with their work as we are.

Attribution.js is the foundation of our attribution tools. We hope you find it useful.

# License
MIT


# Codebase Visualization
![Visualization of the Codebase](./diagram.svg)
