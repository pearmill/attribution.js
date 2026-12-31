/**
 * @jest-environment node
 */
import * as attribution from '../attribution';
import log from '../lib/log';

describe("module without a DOM", () => {
  it("should not throw, and return empty values.", () => {
    expect(typeof window).toEqual('undefined');

    expect(attribution.settings({ debug: true }).debug).toEqual(true);
    expect(attribution.save()).toBeUndefined();
    expect(attribution.params()).toBeNull();
    expect(attribution.firstClickParams()).toBeUndefined();
    expect(attribution.historicalParams()).toEqual([]);
    expect(() => log('test')).not.toThrow();
  });
});
