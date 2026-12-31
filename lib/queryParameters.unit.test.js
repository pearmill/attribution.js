import queryParameters from './queryParameters'

describe("queryParameters function", () => {
  it("it should return an empty object when no query paramters are set.", () => {
    window.history.pushState(null, '', '?')

    expect(queryParameters({ trackQueryParameters: ['utm_campaign'] })).toEqual({});
  });

  it("it should return an empty object when no trackQueryParameters are set.", () => {
    window.history.pushState(null, '', '?random-param=hello&another-param=okay')

    expect(queryParameters({ trackQueryParameters: ['utm_campaign'] })).toEqual({});
  });

  it("it should return an object containing all query parameters that are listed in trackQueryParameters.", () => {
    const params = {
      utm_campaign: 'hello',
      utm_source: 'source',
      utm_medium: 'medium'
    }

    window.history.pushState(null, '', '?' + Object.keys(params).map((key) => `${key}=${params[key]}`).join('&'))

    expect(queryParameters({ trackQueryParameters: Object.keys(params) })).toEqual(params);
  });

  describe("parsing", () => {
    const parse = (search, trackQueryParameters = ['utm_campaign', 'utm_source']) => {
      window.history.pushState(null, '', search)

      return queryParameters({ trackQueryParameters })
    }

    it("it should keep the raw value of malformed parameters, and still return the others.", () => {
      expect(parse('?x=%zz&%zz=x&utm_campaign=100%&utm_source=a%20b')).toEqual({
        utm_campaign: '100%',
        utm_source: 'a b'
      });
    });

    it("it should decode + as a space, and %2B as +.", () => {
      expect(parse('?utm_campaign=spring+sale%2B1')).toEqual({ utm_campaign: 'spring sale+1' });
    });

    it("it should not truncate values containing =.", () => {
      expect(parse('?utm_campaign=a=b==')).toEqual({ utm_campaign: 'a=b==' });
    });

    it("it should return an empty string for keys without a value.", () => {
      expect(parse('?utm_campaign&utm_source=')).toEqual({ utm_campaign: '', utm_source: '' });
    });

    it("it should use the last value of duplicate keys.", () => {
      expect(parse('?utm_campaign=first&utm_campaign=last')).toEqual({ utm_campaign: 'last' });
    });

    it("it should not be affected by __proto__ keys.", () => {
      const result = parse('?__proto__=x&utm_campaign=test', ['__proto__', 'utm_campaign']);

      expect(result).toEqual({ utm_campaign: 'test' });
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    });
  });
});
