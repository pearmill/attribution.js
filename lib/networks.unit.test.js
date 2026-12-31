import fs from 'fs'
import path from 'path'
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

  networks.organicClickIdParameters.forEach((name) => {
    it(`should only save a visit that only has ${name} when saveOrganicClickIds is true.`, () => {
      expect(visit(`?${name}=abc`)).toBeUndefined();
      expect(visit(`?utm_source=x&${name}=abc`).query[name]).toEqual('abc');

      attribution.settings({ saveOrganicClickIds: true })

      expect(visit(`?${name}=abc`).query).toEqual({ [name]: 'abc' });
      expect(visit(`?${name}=`)).toBeUndefined();
    });
  });

  it("should keep to the listed parameters when saveOrganicClickIds is true.", () => {
    attribution.settings({ saveOrganicClickIds: true, organicClickIdParameters: ['fbclid'] })

    expect(visit('?epik=abc')).toBeUndefined();
    expect(visit('?ref=abc')).toBeUndefined();
    expect(visit('?fbclid=abc').query).toEqual({ fbclid: 'abc' });
    expect(visit('?gclid=abc').query).toEqual({ gclid: 'abc' });

    attribution.settings({ organicClickIdParameters: null })
    expect(visit('?fbclid=abc')).toBeUndefined();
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

  it("should not throw when clickIdParameters is null.", () => {
    attribution.settings({ clickIdParameters: null })

    expect(visit('?gclid=abc')).toBeUndefined();
  });

  it("should ignore the case of names in clickIdParameters.", () => {
    attribution.settings({ clickIdParameters: ['sccid'] })

    expect(visit('?ScCid=abc').query).toEqual({ ScCid: 'abc' });
  });

  it("should match the table in API.md.", () => {
    const table = fs.readFileSync(path.join(__dirname, '../API.md'), 'utf8')
    .split('\n')
    .filter(line => /^\| /.test(line))
    .slice(2)
    .map(line => line.split('|').slice(2, 6).map(cell => cell.match(/[^`, ]+(?=`)/g) || []))
    const column = index => [].concat(...table.map(row => row[index])).sort()

    expect(column(0)).toEqual([...networks.clickIdParameters].sort());
    expect(column(1)).toEqual([...networks.organicClickIdParameters].sort());
    expect(column(2)).toEqual(networks.otherParameters.filter(n => n !== 'ref').sort());
    expect(column(3)).toEqual(networks.cookies.filter(n => !/^(__utm|_gaexp|_opt_)/.test(n)).sort());
  });
});
