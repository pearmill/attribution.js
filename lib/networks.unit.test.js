import * as attribution from './index'
import * as networks from './networks'

const defaultSettings = attribution.settings()

const visit = (search) => {
  window.history.pushState({}, '', '/' + search)

  return attribution.save()
}

describe("ad networks", () => {
  beforeEach(() => {
    localStorage.clear()
    attribution.settings(defaultSettings)
  });

  networks.clickIdParameters.forEach((name) => {
    it(`should save a visit that only has ${name}.`, () => {
      expect(visit(`?${name}=Abc-1_2`).query).toEqual({ [name]: 'Abc-1_2' });
      expect(attribution.historicalParams().length).toEqual(1);
    });
  });

  networks.otherParameters.forEach((name) => {
    it(`should store ${name}, but not save a visit because of it.`, () => {
      expect(visit(`?${name}=abc`)).toBeUndefined();
      expect(attribution.historicalParams()).toEqual([]);
      expect(visit(`?utm_source=x&${name}=abc`).query[name]).toEqual('abc');
    });
  });

  it("should ignore a visit with an empty click ID.", () => {
    expect(visit('?gclid=')).toBeUndefined();
  });

  it("should only save visits with UTM parameters when clickIdParameters is empty.", () => {
    attribution.settings({ clickIdParameters: [] })

    expect(visit('?gclid=abc')).toBeUndefined();
    expect(visit('?gclid=abc&utm_source=x').query).toEqual({ gclid: 'abc', utm_source: 'x' });
  });

  it("should let other parameters count as click IDs.", () => {
    attribution.settings({ clickIdParameters: ['fbclid'] })

    expect(visit('?fbclid=abc').query).toEqual({ fbclid: 'abc' });
  });

  it("should store network cookies, including ones with dynamic names.", () => {
    document.cookie = '_ga_ABC123=GS2.1'
    document.cookie = '_uetmsclkid=_uet123'
    document.cookie = 'session=secret'

    const { cookies } = visit('?msclkid=123')

    expect(cookies._ga_ABC123).toEqual('GS2.1');
    expect(cookies._uetmsclkid).toEqual('_uet123');
    expect(cookies.session).toBeUndefined();
  });

  it("should not list a name twice.", () => {
    [defaultSettings.trackQueryParameters, defaultSettings.trackCookies].forEach((names) => {
      expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
    })
  });
});
