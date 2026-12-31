import fs from 'fs'
import path from 'path'

describe("attribution.min.js", () => {
  it("should set window.attribution and save visits.", () => {
    const bundle = fs.readFileSync(path.join(__dirname, '../attribution.min.js'), 'utf8')
    window.history.pushState({}, '', '/?gclid=abc')
    window.eval(bundle)

    expect(window.attribution.save().query).toEqual({ gclid: 'abc' });
    expect(window.attribution.firstClickParams().query).toEqual({ gclid: 'abc' });
  });
});
