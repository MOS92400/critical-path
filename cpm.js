// Critical path method and PERT math. No page code here, so it can be tested with Node.
(function (root) {
  "use strict";

  // PERT: expected time = (a + 4m + b) / 6, variance = ((b - a) / 6)^2.
  function pert(a, m, b) {
    if (!(a <= m && m <= b)) throw new Error("Use a <= m <= b");
    return { mean: (a + 4 * m + b) / 6, variance: Math.pow((b - a) / 6, 2) };
  }

  // tasks: [{ id, duration, before: ["A", "B"] }]
  function schedule(tasks) {
    var map = new Map(), order = [], state = new Map(), EPS = 1e-9;
    tasks.forEach(function (t) {
      if (!t.id) throw new Error("A task has no name");
      if (map.has(t.id)) throw new Error("Task " + t.id + " appears twice");
      if (!(t.duration >= 0) || !isFinite(t.duration)) throw new Error("Task " + t.id + " needs a duration of 0 or more");
      map.set(t.id, { id: t.id, duration: t.duration, before: Array.from(new Set(t.before)), after: [] });
    });
    map.forEach(function (t) {
      t.before.forEach(function (p) {
        if (!map.has(p)) throw new Error("Task " + t.id + " follows " + p + ", which is not in the list");
        map.get(p).after.push(t.id);
      });
    });
    function visit(t) {
      if (state.get(t.id) === "done") return;
      if (state.get(t.id) === "open") throw new Error("Task " + t.id + " is part of a loop");
      state.set(t.id, "open");
      t.before.forEach(function (p) { visit(map.get(p)); });
      state.set(t.id, "done");
      order.push(t);
    }
    map.forEach(visit);

    order.forEach(function (t) {
      t.es = t.before.reduce(function (x, p) { return Math.max(x, map.get(p).ef); }, 0);
      t.ef = t.es + t.duration;
    });
    var length = order.reduce(function (x, t) { return Math.max(x, t.ef); }, 0);
    order.slice().reverse().forEach(function (t) {
      t.lf = t.after.reduce(function (x, n) { return Math.min(x, map.get(n).ls); }, length);
      t.ls = t.lf - t.duration;
      t.slack = Math.abs(t.ls - t.es) < EPS ? 0 : t.ls - t.es;
      t.critical = t.slack === 0;
    });

    // A project can have several critical paths. Stop at 50 to keep the page fast.
    var paths = [];
    function walk(t, path) {
      if (paths.length >= 50) return;
      if (Math.abs(t.ef - length) < EPS && !t.after.length) { paths.push(path); return; }
      t.after.forEach(function (n) {
        var next = map.get(n);
        if (next.critical && Math.abs(next.es - t.ef) < EPS) walk(next, path.concat(n));
      });
    }
    map.forEach(function (t) { if (t.critical && !t.before.length) walk(t, [t.id]); });
    return { length: length, tasks: Array.from(map.values()), paths: paths };
  }

  var api = { pert: pert, schedule: schedule };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CPM = api;
})(this);
