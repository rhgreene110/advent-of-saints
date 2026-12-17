/* Calendar router (static, GitHub Pages safe).
   One shared codebase serves several calendar types by URL path:
     /          -> advent (backward compatible; existing shared links keep working)
     /advent/   -> advent
     /riddles/  -> riddles
     /dairy-safety/ -> dairy-safety
     /chemistry/ -> chemistry
   Each type has a directory entry point (advent/index.html, riddles/index.html),
   so /advent, /advent/, /riddles and /riddles/ all resolve on a plain static
   server with no rewrite rules (a bare directory name gets a trailing-slash
   redirect from the host). 404.html uses the same table for stray sub-paths. */
(function (global) {
  var ROUTES = [
    { type: "riddles", prefix: "/riddles" },
    { type: "dairy-safety", prefix: "/dairy-safety" },
    { type: "chemistry", prefix: "/chemistry" },
    { type: "advent", prefix: "/advent" }
  ];
  function typeForPath(pathname) {
    var p = String(pathname || "/");
    for (var i = 0; i < ROUTES.length; i++) {
      var pre = ROUTES[i].prefix;
      if (p === pre || p.indexOf(pre + "/") === 0) return ROUTES[i].type;
    }
    return "advent";
  }
  // Canonical directory URL for a type, e.g. "/riddles/".
  function dirFor(type) {
    for (var i = 0; i < ROUTES.length; i++) if (ROUTES[i].type === type) return ROUTES[i].prefix + "/";
    return "/";
  }
  // Absolute base used in generated share links. Keeps the calendar path:
  // a link sent from /riddles/ always points back at /riddles/.
  function shareBase(type) {
    var loc = global.location;
    if (loc.protocol === "file:") return loc.href.split(/[?#]/)[0];
    var p = loc.pathname.replace(/index\.html$/, "");
    if (typeForPath(p) === type && type !== "advent") {
      // Normal case on the live site: /riddles/ (also repairs /riddles/foo).
      var dir = dirFor(type);
      if (p.indexOf(dir) === 0 || p === dir.slice(0, -1)) p = dir;
    }
    if (p.charAt(p.length - 1) !== "/" && p.indexOf(".") === -1) p += "/";
    return loc.origin + p;
  }
  global.CalendarRouter = { routes: ROUTES, typeForPath: typeForPath, dirFor: dirFor, shareBase: shareBase,
    current: function () { return typeForPath(global.location.pathname); } };
})(window);
