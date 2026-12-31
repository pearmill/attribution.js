# Attribution.js

Attribution.js automatically collects and stores marketing channel data into localStorage, and makes it available via a simple to use API to be used in internal and external analytics tools.

Attribution.js is open source and powers our attribution and lead scoring tools at [Pearmill](https://pearmill.com?utm_campaign=attribution-js&utm_source=open-source&utm_medium=github), a software-powered advertising growth studio.

You can read [this short background story](https://github.com/pearmill/attribution.js/#background) about why we've developed this and what problem it solves.

Specifically, this library tracks all UTM parameters (`utm_campaign`, `utm_source`, etc.), the click IDs that ad networks add to your links (`gclid`, `msclkid`, `ttclid`, `li_fat_id`, `aleid`, etc.) and their key first-party cookies (`_fbp`, `_fbc` from Meta, `_ga` from GA, etc.), and saves them to localStorage. You can then retrieve them and pass them along as part of user actions to your internal or external analytics tools.

It supports Google, Microsoft (Bing), Meta, LinkedIn, TikTok, AppLovin, OpenAI (ChatGPT), Reddit, Pinterest, Snapchat, X and more. See [the full list](https://github.com/pearmill/attribution.js/blob/main/API.md#supported-ad-networks).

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
!function(){"use strict";var t={d:function(e,r){for(var n in r)t.o(r,n)&&!t.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:r[n]})},o:function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},r:function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},dn:function(t){var e=Object.getOwnPropertyDescriptor(t,"name");(!e||!e.writable&&e.configurable)&&Object.defineProperty(t,"name",{value:"default",configurable:!0})}},e={};t.r(e),t.d(e,{firstClickParams:function(){return j},historicalParams:function(){return k},params:function(){return S},save:function(){return O},settings:function(){return h}});var r=function(t){try{return decodeURIComponent(t.replace(/\+/g," "))}catch(e){return t}},n=function(t){var e=t.trackQueryParameters,n={},i={};return window.location.search.substring(1).split("&").forEach(function(t){var o=t.indexOf("="),c=r(o<0?t:t.slice(0,o)),a=o<0?"":r(t.slice(o+1));if(e.indexOf(c)>=0)return n[c]=a,void(i[c]=!0);var u=e.filter(function(t){return String(t).toLowerCase()===c.toLowerCase()})[0];u&&!i[u]&&(n[u]=a)}),n};function i(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)"__proto__"!==n&&(t[n]=r[n])}return t}t.dn(n);var o=function t(e,r){function n(t,n,o){if("undefined"!=typeof document){"number"==typeof(o=i({},r,o)).expires&&(o.expires=new Date(Date.now()+864e5*o.expires)),o.expires&&(o.expires=o.expires.toUTCString()),t=encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape);var c="";for(var a in o)o[a]&&(c+="; "+a,!0!==o[a]&&(c+="="+o[a].split(";")[0]));return document.cookie=t+"="+e.write(n,t)+c}}return Object.create({set:n,get:function(t){if("undefined"!=typeof document&&(!arguments.length||t)){for(var r=document.cookie?document.cookie.split("; "):[],n={},i=0;i<r.length;i++){var o=r[i].split("="),c=o.slice(1).join("=");try{var a=decodeURIComponent(o[0]);if(a in n||(n[a]=e.read(c,a)),t===a)break}catch(t){}}return t?n[t]:n}},remove:function(t,e){n(t,"",i({},e,{expires:-1}))},withAttributes:function(e){return t(this.converter,i({},this.attributes,e))},withConverter:function(e){return t(i({},this.converter,e),this.attributes)}},{attributes:{value:Object.freeze(r)},converter:{value:Object.freeze(e)}})}({read:function(t){return'"'===t[0]&&(t=t.slice(1,-1)),t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent)},write:function(t){return encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,decodeURIComponent)}},{path:"/"}),c=function(){if("undefined"!=typeof window&&window.attribution&&window.attribution.settings&&window.attribution.settings().debug){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];console.log.apply(console.log,["[Attribution.js]"].concat(e))}};t.dn(c);var a=function(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];console.error.apply(console.error,["[Attribution.js]"].concat(e))},u=function(t){var e={},r=function(t){var r=o.get(t);r&&(e[t]=r)};try{t.trackCookies.filter(function(t){return"string"==typeof t}).forEach(function(t){if("*"===t.slice(-1)){var e=t.slice(0,-1);Object.keys(o.get()).filter(function(t){return 0===t.indexOf(e)}).forEach(r)}else r(t)})}catch(t){a("[document.cookie failed]",t)}return e};t.dn(u);var f=function(t){if("undefined"==typeof window)return[];try{var e=localStorage.getItem(t.localStorageName),r=JSON.parse(e);return Array.isArray(r)?r:[]}catch(t){return a("[localStorage.getItem + parse failed]",t),[]}},l=["gclid","gbraid","wbraid","dclid","msclkid","li_fat_id","ttclid","aleid","alart","oppref","rdt_cid","ScCid","twclid","qclid","ndclid","tblci","dicbo","vmcid","yclid"],d=["fbclid","epik","srsltid","clxid","ysclid"];function s(t){return s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},s(t)}function p(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter(function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable})),r.push.apply(r,n)}return r}function m(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?p(Object(r),!0).forEach(function(e){_(t,e,r[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):p(Object(r)).forEach(function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))})}return t}function _(t,e,r){return(e=function(t){var e=g(t,"string");return"symbol"==s(e)?e:e+""}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function g(t,e){if("object"!=s(t)&&"function"!=typeof t||!t)return t;for(var r,n,i=g.call,o="undefined"!=typeof Symbol&&null!=(r=t[Symbol.toPrimitive]),c=o?1:2;c--;)if((o||"function"==typeof(r="string"===e==!c?t.valueOf:t.toString))&&("object"!=s(n=o?i.call(r,t,e||"default"):i.call(r,t))&&"function"!=typeof n||!n))return n;throw new TypeError(o?"@@toPrimitive must return a primitive value.":"Cannot convert object to primitive value")}function y(t){var e=function(t){var e="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(Array.isArray(t)&&(null==e||e===("undefined"!=typeof Symbol&&[][Symbol.iterator])||e===[]["@@iterator"]))return t;if(null!=e){for(var r,n=[],i=e.call(t);!(r=i.next()).done;)n.push(r.value);return n}}(t);return e===t?b(t):e||function(t,e){if(t){if("string"==typeof t)return b(t,e);var r={}.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?b(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function b(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=Array(e);r<e;r++)n[r]=t[r];return n}var v={localStorageName:"_attrbjs",limitVisits:5,trackQueryParameters:[].concat(y(["utm_campaign","utm_medium","utm_source","utm_content","utm_term","utm_id","utm_source_platform","utm_creative_format","utm_marketing_tactic"]),y(l),y(d),y(["ref","aref","gclsrc","gad_source","gad_campaignid"])),clickIdParameters:l,organicClickIdParameters:d,trackCookies:["_fbc","_fbp","_ga","_ga_*","_gid","__utma","__utmb","__utmc","__utmz","__utmv","__utmx","__utmxx","_gaexp","_opt_awcid","_opt_awmid","_opt_awgid","_opt_awkid","_opt_utmc","_gcl_au","_gcl_aw","_gcl_dc","_gcl_gb","_gcl_ag","_gcl_gs","_gac_*","_uetmsclkid","_uetclxid","_uetvid","_uetsid","li_fat_id","ttclid","_ttp","_axeid","_axart","_axwrt","axwrt","__oppref","__obref","_rdt_cid","_rdt_uuid","_epik","_derived_epik","_pin_unauth","_scid","_twclid","_twpid","quora_qclid","ndclid","amznAref","dicbo_id","vmcid","vmuuid","_ym_uid"],trackReferrer:!0,ignoreVisitsWithoutUTMParameters:!0,saveOrganicClickIds:!1,visitFilterFunction:null,debug:!1},w=null,O=function(){if("undefined"!=typeof window&&"undefined"!=typeof document){var t=f(v);if(w={time:(new Date).toUTCString(),query:n(v),cookies:u(v),page:window.location.href},v.trackReferrer&&(w.referrer=document.referrer),v.ignoreVisitsWithoutUTMParameters){var e=[].concat(y(v.clickIdParameters||[]),y(v.saveOrganicClickIds&&v.organicClickIdParameters||[])).map(function(t){return String(t).toLowerCase()}),r=!0;if(Object.keys(w.query||{}).forEach(function(t){var n=e.indexOf(t.toLowerCase())>=0;(/utm/i.test(t)||n&&w.query[t])&&(r=!1)}),r)return void c("Ignoring visit, no UTM parameters or click IDs found.")}if(!v.visitFilterFunction||v.visitFilterFunction(w)){var i=[].concat(y(t),[w]).filter(function(t){return!!t}),o=v.limitVisits;return i.length>o&&(i=[i[0]].concat(y(o>=2?i.slice(1-o):[]))),function(t,e){try{var r=JSON.stringify(e);localStorage.setItem(t.localStorageName,r)}catch(t){a("[localStorage.setItem + parse failed]",t)}}(v,i),w}c("Ignoring visit, visitFilterFunction returned falsey.")}},h=function(t){return t&&(v=m(m({},v),t)),v},S=function(){return w||O(),w},j=function(){return f(v)[0]},k=function(){return f(v)};"undefined"!=typeof window&&(window.attribution=e)}();

attribution.save();
```

This automatically calls the [attribution.save()](https://github.com/pearmill/attribution.js/blob/main/API.md#save) function (in the last line). If you're modifying the settings, call the [attribution.settings()](https://github.com/pearmill/attribution.js/blob/main/API.md#settings) function before the [attribution.save()](https://github.com/pearmill/attribution.js/blob/main/API.md#save) call.

## Usage

In order to actually track a visit, you are to call [attribution.save()](https://github.com/pearmill/attribution.js/blob/main/API.md#save) function.

You can control the parameters the module saves, and how it tracks visits using the [attribution.settings()](https://github.com/pearmill/attribution.js/blob/main/API.md#settings) function.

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
