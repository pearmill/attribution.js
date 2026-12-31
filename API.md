# Attribution.js API

## settings
You can use this function to set or retrieve the current settings. If you change the settings, all the subsequent [save](https://github.com/pearmill/attribution.js/blob/main/API.md#analyticsjs) calls will be affected.

**Signature**
```javascript
// options – (optional) - settings attributes to set/change
attribution.settings(options = {});
```

You can pass the following parameters as part of the `options` object:

* `localStorageName` – string – localStorage key. Default: `_attrbjs`.
* `limitVisits` – limit the number of tracked visits. It always keeps the first visit and the most recent ones; `1` or less keeps only the first. Lowering it trims the stored history the next time a visit is saved. Default: `5`.
* `trackQueryParameters` – array – query parameters to keep track of. Names match regardless of case, and are stored as listed here. Default: all parameters under [Supported ad networks](#supported-ad-networks).
* `clickIdParameters` – array – query parameters that mark a visit as an ad click, so it's saved even without a `utm_*` parameter. They also have to be in `trackQueryParameters`. Default: the parameters in the "Click IDs" column under [Supported ad networks](#supported-ad-networks). Set to `[]` to only save visits with a `utm_*` parameter.
* `trackCookies` – array – cookies to keep track of. A name ending in `*` matches all cookies that start with it: `_ga_*` tracks `_ga_ABC123`. Avoid a bare `*`, which would store every cookie, including session tokens. Default: all cookies under [Supported ad networks](#supported-ad-networks).
* `trackReferrer` – boolean – whether or not to keep track of the referrer. Default: `true`
* `ignoreVisitsWithoutUTMParameters` – boolean – whether or not to ignore visits that include neither a `utm_*` parameter nor a click ID (see `clickIdParameters`). Default: `true`
* `saveOrganicClickIds` – boolean – whether or not to also save visits whose only click ID is one that organic links can have (see `organicClickIdParameters`). Turn it on if your ads on those networks don't use UTM parameters. Organic visits from them are then saved too, and count toward `limitVisits`. Default: `false`
* `organicClickIdParameters` – array – the click IDs that `saveOrganicClickIds` applies to. They also have to be in `trackQueryParameters`. Default: the parameters in the "Click IDs (also organic)" column under [Supported ad networks](#supported-ad-networks).
* `visitFilterFunction` – function – a function to block or allow tracking. Default: `null`
* `debug` – boolean – whether or not to log debug information. Default: `false`

**Returns**

Function returns the full settings object.

```json
{
  "localStorageName": "_attrbjs",
  "limitVisits": 5,
  "trackQueryParameters": ["utm_campaign", "utm_medium", "..."],
  "clickIdParameters": ["gclid", "gbraid", "..."],
  "trackCookies": ["_fbc", "_fbp", "..."],
  "trackReferrer": true,
  "ignoreVisitsWithoutUTMParameters": true,
  "saveOrganicClickIds": false,
  "organicClickIdParameters": ["fbclid", "epik", "..."],
  "visitFilterFunction": null,
  "debug": false
}
```

**Usage**
```javascript
// Set settings
attribution.settings({
  limitVisits: 10
});

// Get settings
attribution.settings();
```

Lists you pass replace the defaults. To add to them instead:

```javascript
attribution.settings({
  trackQueryParameters: attribution.settings().trackQueryParameters.concat(['my_param'])
});
```

### Supported ad networks

These are tracked by default. A visit is saved if it has a `utm_*` parameter or one of the click IDs in the first column. Click IDs in the "also organic" column can come from links that aren't ads, so they're stored but don't cause a visit to be saved unless you turn on `saveOrganicClickIds`. Until then, **keep using UTM parameters on Meta and Pinterest ads**. "Other parameters" never cause a visit to be saved, so Amazon ads need UTM parameters too.

| Network | Click IDs | Click IDs (also organic) | Other parameters | Cookies |
| --- | --- | --- | --- | --- |
| Google (Ads, Analytics, CM360, DV360) | `gclid`, `gbraid`, `wbraid`, `dclid` | `srsltid` | `gclsrc`, `gad_source`, `gad_campaignid` | `_ga`, `_ga_*`, `_gid`, `_gcl_au`, `_gcl_aw`, `_gcl_dc`, `_gcl_gb`, `_gcl_ag`, `_gcl_gs`, `_gac_*` |
| Microsoft (Bing) | `msclkid` | `clxid` | | `_uetmsclkid`, `_uetclxid`, `_uetvid`, `_uetsid` |
| Meta (Facebook, Instagram) | | `fbclid` | | `_fbc`, `_fbp` |
| LinkedIn | `li_fat_id` | | | `li_fat_id` |
| TikTok | `ttclid` | | | `ttclid`, `_ttp` |
| AppLovin (Axon) | `aleid`, `alart` | | | `_axeid`, `_axart`, `_axwrt`, `axwrt` |
| OpenAI (ChatGPT) | `oppref` | | | `__oppref`, `__obref` |
| Reddit | `rdt_cid` | | | `_rdt_cid`, `_rdt_uuid` |
| Pinterest | | `epik` | | `_epik`, `_derived_epik`, `_pin_unauth` |
| Snapchat | `ScCid` | | | `_scid` |
| X (Twitter) | `twclid` | | | `_twclid`, `_twpid` |
| Quora | `qclid` | | | `quora_qclid` |
| Nextdoor | `ndclid` | | | `ndclid` |
| Amazon Ads | | | `aref` | `amznAref` |
| Taboola | `tblci` | | | |
| Outbrain | `dicbo` | | | `dicbo_id` |
| Yahoo DSP | `vmcid` | | | `vmcid`, `vmuuid` |
| Yandex | `yclid` | `ysclid` | | `_ym_uid` |

Also tracked: `utm_campaign`, `utm_medium`, `utm_source`, `utm_content`, `utm_term`, `utm_id`, `utm_source_platform`, `utm_creative_format`, `utm_marketing_tactic` and `ref`, and the cookies of the discontinued Universal Analytics (`__utm*`) and Google Optimize (`_gaexp`, `_opt_*`).

Good to know when sending these to a conversion API:

* Values are stored exactly as the network set them, and some cookies need unpacking. TikTok's `ttclid` cookie ends in `.<timestamp>`, Microsoft's `_uetmsclkid` starts with `_uet`, and the `_twclid` and `dicbo_id` cookies can contain JSON. Prefer the query parameter when you have both.
* Click IDs are case sensitive, so don't lowercase them.
* Cookies are read when `save` is called. Pixels that load later, or wait for consent, may not have set theirs yet on the first visit.
* Yahoo and Outbrain may only add their click ID if you add their macro to your ad URLs. Nextdoor, Quora and LinkedIn may need click IDs turned on in your account.
* These values identify a browser or a click. Make sure storing them is covered by your privacy policy and consent setup.

## save

Calling this function tracks the visit information. It is **not called automatically**, so you are required to call it every time the user visits a page.

Each time it's called, a new visit is tracked.

**Signature**
```javascript
attribution.save();
```

**Returns**

Function returns the saved parameters object if the visit is saved, or undefined if the visit is ignored due to settings.

```json
{
  "time": "Sat, 21 Dec 2019 10:42:08 GMT",
  "query": {
    "utm_campaign": "test"
  },
  "cookies": {
    "_ga": "...",
    "_gid": "..."
  },
  "page": "https://pearmill.com/?utm_campaign=test",
  "referrer": ""
}
```

## params

Retrieve the current visit's parameters. Note: this function calls `save` for you if you haven't called it yet.

**Signature**
```javascript
attribution.params();
```

**Returns**

Function returns the parameters object for the current visit.

```json
{
  "time": "Sat, 21 Dec 2019 10:42:08 GMT",
  "query": {
    "utm_campaign": "test"
  },
  "cookies": {
    "_ga": "...",
    "_gid": "..."
  },
  "page": "https://pearmill.com/?utm_campaign=test",
  "referrer": ""
}
```

`save` and `params` do nothing outside of a browser, such as during server-side rendering: `save` returns `undefined` and `params` returns `null`. The package is published as ES modules, so server-side code has to go through a bundler or transpiler to import it.

## firstClickParams

Retrieve the first tracked visit's parameters.

**Signature**
```javascript
attribution.firstClickParams();
```

**Returns**

Function returns first tracked visits parameters object.

```json
{
  "time": "Sat, 21 Dec 2019 10:41:47 GMT",
  "query": {
    "utm_campaign": "hello"
  },
  "cookies": {
    "_ga": "...",
    "_gid": "..."
  },
  "page": "https://pearmill.com/?utm_campaign=hello",
  "referrer": "https://google.com"
}
```

## historicalParams

Retrieve all historical tracked visits' parameters.

**Signature**
```javascript
attribution.historicalParams();
```
**Returns**

Function returns an array of all tracked visits' parameters objects.

```json
[
  {
    "time": "Sat, 21 Dec 2019 10:41:47 GMT",
    "query": {
      "utm_campaign": "hello"
    },
    "cookies": {
      "_ga": "...",
      "_gid": "..."
    },
    "page": "https://pearmill.com?utm_campaign=hello",
    "referrer": "https://google.com"
  },
  {
    "time": "Sat, 21 Dec 2019 10:42:08 GMT",
    "query": {
      "utm_campaign": "test"
    },
    "cookies": {
      "_ga": "...",
      "_gid": "..."
    },
    "page": "https://pearmill.com?utm_campaign=test",
    "referrer": ""
  }
]
```
