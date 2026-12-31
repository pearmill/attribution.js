import * as attribution from './index'
import * as visitParameters from './visitParameters'

const defaultSetttings = attribution.settings();

describe("module", () => {
  beforeEach(() => {
    // Reset history
    visitParameters.set(attribution.settings(), []);
    visitParameters.set(defaultSetttings, []);

    // Reset settings

    attribution.settings(defaultSetttings);
  });

  describe("settings", () => {
    it("it should update trackingSettings when passed options", () => {
        const settings = attribution.settings({
          test: true
        });

        expect(settings.test).toEqual(true);
    });

    it("it should return trackingSettings when no options are passed", () => {
      const settings = attribution.settings();

      expect(settings).toBeTruthy()
      expect(settings.localStorageName).toBeTruthy();
    });
  });

  describe("save", () => {
    it("should save referrer if trackReferrer is truthy.", () => {
      attribution.settings({
        trackReferrer: true
      });

      Object.defineProperty(document, 'referrer', {
        writable: true,
        value: 'https://fake.com'
      });

      attribution.save();

      const params = attribution.params();
      expect(params).toBeTruthy();
      expect(params.referrer).toBeTruthy();
      expect(params.referrer).toEqual("https://fake.com");
    });

    it("should not save referrer it trackReferrer is falsey.", () => {
      attribution.settings({
        trackReferrer: false
      });

      Object.defineProperty(document, 'referrer', {
        writable: true,
        value: 'https://fake.com'
      });

      attribution.save();

      const params = attribution.params();
      expect(params).toBeTruthy();
      expect(params.referrer).toBeUndefined();
    });

    it("should ignore visits without UTM params if ignoreVisitsWithoutUTMParameters is truthy.", () => {
      window.history.pushState(null, '', '?')

      attribution.settings({
        ignoreVisitsWithoutUTMParameters: true
      });

      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(0);
    });

    it("should save visits without UTM params if ignoreVisitsWithoutUTMParameters is falsey.", () => {
      window.history.pushState(null, '', '?')

      attribution.settings({
        ignoreVisitsWithoutUTMParameters: false
      });

      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(1);
    });


    it("should save visits with utm params", () => {
      window.history.pushState(null, '', '?utm_campaign=test')

      attribution.settings({
        ignoreVisitsWithoutUTMParameters: true
      });

      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(1);
    });

    it("should not save visits if visitFilterFunction returns falsey.", () => {
      attribution.settings({
        visitFilterFunction: ({ query, cookies }) => {
          expect(query).toBeTruthy();
          expect(cookies).toBeTruthy();

          return false
        }
      });

      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(0);
    });

    it("should save visits if visitFilterFunction returns truthy.", () => {
      attribution.settings({
        visitFilterFunction: ({ query, cookies }) => {
          expect(query).toBeTruthy();
          expect(cookies).toBeTruthy();

          return true
        }
      });

      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(1);
    });

    it("should respect limitVisits setting.", () => {
      attribution.settings({
        limitVisits: 3
      })

      attribution.save();
      attribution.save();
      attribution.save();
      attribution.save();
      attribution.save();

      const visits = visitParameters.get(attribution.settings());
      expect(visits).toBeTruthy();
      expect(visits.length).toEqual(3);
    });
  });

  describe("limitVisits", () => {
    const saveWithHistory = (limitVisits) => {
      attribution.settings({ limitVisits, ignoreVisitsWithoutUTMParameters: false });
      visitParameters.set(attribution.settings(), [1, 2, 3, 4, 5].map(id => ({ id })));

      const visit = attribution.save();

      return attribution.historicalParams().map(v => v.id || (v.time === visit.time && 'new'));
    }

    it("should drop the oldest visits after the first one.", () => {
      expect(saveWithHistory(5)).toEqual([1, 3, 4, 5, 'new']);
    });

    it("should shrink existing history when lowered.", () => {
      expect(saveWithHistory(3)).toEqual([1, 5, 'new']);
      expect(saveWithHistory(2)).toEqual([1, 'new']);
    });

    it("should keep only the first visit when it's 1 or less.", () => {
      expect(saveWithHistory(1)).toEqual([1]);
      expect(saveWithHistory(0)).toEqual([1]);
      expect(saveWithHistory(-1)).toEqual([1]);
    });
  });

  describe("bad environments", () => {
    beforeEach(() => {
      window.history.pushState(null, '', '?');
      attribution.settings({ ignoreVisitsWithoutUTMParameters: false });
    });

    it("should replace stored data that isn't an array.", () => {
      localStorage.setItem(attribution.settings().localStorageName, '{}');

      const visit = attribution.save();

      expect(attribution.historicalParams()).toEqual([visit]);
    });

    it("should not throw on malformed query parameters.", () => {
      window.history.pushState(null, '', '?x=%zz&utm_campaign=test');

      expect(attribution.save().query).toEqual({ utm_campaign: 'test' });
    });

    it("should not throw when localStorage is blocked.", () => {
      const descriptor = Object.getOwnPropertyDescriptor(window, 'localStorage');
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get: () => { throw new Error('SecurityError') }
      });

      try {
        expect(attribution.save()).toBeTruthy();
        expect(attribution.params()).toBeTruthy();
        expect(attribution.historicalParams()).toEqual([]);
        expect(attribution.firstClickParams()).toBeUndefined();
      } finally {
        Object.defineProperty(window, 'localStorage', descriptor);
      }
    });
  });
});
