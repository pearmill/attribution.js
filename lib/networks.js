/*
 * Default query parameters and cookies, by ad network. Names were checked
 * against vendor docs and live pixel code in December 2026.
 */

export const utmParameters = [
  'utm_campaign',
  'utm_medium',
  'utm_source',
  'utm_content',
  'utm_term',
  'utm_id',
  'utm_source_platform',
  'utm_creative_format',
  'utm_marketing_tactic'
]

// Added by the networks to ad clicks. A visit with one of these is saved even
// if it has no UTM parameters.
export const clickIdParameters = [
  /* Google Ads, Campaign Manager 360 / Display & Video 360 */
  'gclid',
  'gbraid',
  'wbraid',
  'dclid',

  'msclkid', // Microsoft (Bing)
  'li_fat_id', // LinkedIn
  'ttclid', // TikTok

  /* AppLovin (Axon) */
  'aleid',
  'alart',

  'oppref', // OpenAI (ChatGPT)
  'rdt_cid', // Reddit
  'ScCid', // Snapchat
  'twclid', // X (Twitter)
  'qclid', // Quora
  'ndclid', // Nextdoor
  'tblci', // Taboola
  'dicbo', // Outbrain
  'vmcid', // Yahoo DSP
  'yclid' // Yandex
]

// Click IDs that don't prove an ad click, because organic links can have them
// too. They only cause a visit to be saved with `saveOrganicClickIds`.
export const organicClickIdParameters = [
  'fbclid', // Meta
  'epik', // Pinterest, reported on organic pins
  'srsltid', // Google Merchant Center, also on organic results
  'clxid', // Microsoft, shopping referrals, unclear if only from ads
  'ysclid' // Yandex, organic search only
]

// Stored with a visit, but never the reason to save one.
export const otherParameters = [
  'ref',
  'aref', // Amazon Ads, a name other sites may use

  /* Google Ads, campaign information sent along with the click IDs */
  'gclsrc',
  'gad_source',
  'gad_campaignid'
]

export const cookies = [
  /* Meta: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc */
  '_fbc',
  '_fbp',

  /* Google Analytics */
  '_ga',
  '_ga_*',
  '_gid',
  '__utma',
  '__utmb',
  '__utmc',
  '__utmz',
  '__utmv',
  '__utmx',
  '__utmxx',

  /* Google Optimize */
  '_gaexp',
  '_opt_awcid',
  '_opt_awmid',
  '_opt_awgid',
  '_opt_awkid',
  '_opt_utmc',

  /* Google Ads: https://business.safety.google/adscookies */
  '_gcl_au',
  '_gcl_aw',
  '_gcl_dc',
  '_gcl_gb',
  '_gcl_ag',
  '_gcl_gs',
  '_gac_*',

  /* Microsoft (Bing) */
  '_uetmsclkid',
  '_uetclxid',
  '_uetvid',
  '_uetsid',

  /* LinkedIn */
  'li_fat_id',

  /* TikTok */
  'ttclid',
  '_ttp',

  /* AppLovin (Axon) */
  '_axeid',
  '_axart',
  '_axwrt',
  'axwrt',

  /* OpenAI (ChatGPT) */
  '__oppref',
  '__obref',

  /* Reddit */
  '_rdt_cid',
  '_rdt_uuid',

  /* Pinterest */
  '_epik',
  '_derived_epik',
  '_pin_unauth',

  /* Snapchat */
  '_scid',

  /* X (Twitter) */
  '_twclid',
  '_twpid',

  /* Quora */
  'quora_qclid',

  /* Nextdoor */
  'ndclid',

  /* Amazon Ads */
  'amznAref',

  /* Outbrain */
  'dicbo_id',

  /* Yahoo DSP */
  'vmcid',
  'vmuuid',

  /* Yandex */
  '_ym_uid'
]
