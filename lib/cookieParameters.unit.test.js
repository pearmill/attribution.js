import cookieParameters from './cookieParameters'

describe("cookieParameters function", () => {
  it("it should return an empty object if no cookies are present.", () => {
    document.cookie = "";

    expect(cookieParameters({ trackCookies: ['test'] })).toEqual({});
  });

  it("it should return an empty object if no trackCookies cookies are present.", () => {
    document.cookie = "test=hello;"

    expect(cookieParameters({ trackCookies: ['other-param', 'hello'] })).toEqual({});
  });

  it("it should return the values of all cookies listetd in trackCookies.", () => {
    document.cookie = "test=hello; okay=value;"

    expect(cookieParameters({ trackCookies: ['test', 'other-param'] })).toEqual({
      test: 'hello'
    });
  });

  describe("prefix matching", () => {
    const cookies = ['_ga=main', '_ga_ABC=one', '_ga_DEF=two', '_ga_BAD=%FF', '_gab=other']

    beforeEach(() => {
      cookies.forEach(cookie => { document.cookie = cookie });
    });

    afterEach(() => {
      cookies.forEach(cookie => {
        document.cookie = cookie + '; expires=Thu, 01 Jan 1970 00:00:00 GMT'
      });
    });

    it("it should return all cookies matching a prefix under their own name, skipping malformed ones.", () => {
      expect(cookieParameters({ trackCookies: ['_ga_*'] })).toEqual({
        _ga_ABC: 'one',
        _ga_DEF: 'two'
      });
    });

    it("it should combine prefixes and exact names.", () => {
      expect(cookieParameters({ trackCookies: ['_ga', '_ga_*', '_none_*'] })).toEqual({
        _ga: 'main',
        _ga_ABC: 'one',
        _ga_DEF: 'two'
      });
    });
  });

  it("it should return an empty object if cookies are blocked.", () => {
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => { throw new Error('SecurityError') }
    });

    try {
      expect(cookieParameters({ trackCookies: ['_ga', '_ga_*'] })).toEqual({});
    } finally {
      delete document.cookie
    }
  });

  it("it should skip names that aren't strings.", () => {
    document.cookie = 'after=1'

    expect(cookieParameters({ trackCookies: [undefined, 'after'] })).toEqual({ after: '1' });
  });
});
