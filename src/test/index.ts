// Local harness: send the browser to the real Cod page. 0K registers its
// service worker relative to that page, so the app must run from /dist/.
location.replace(new URL('./dist/index.html', location.href));
