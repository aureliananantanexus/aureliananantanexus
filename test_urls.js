const http = require('https');

const urls = [
  "https://assets.mixkit.co/videos/preview/mixkit-heavy-excavator-under-construction-41584-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-wind-turbines-spinning-in-a-field-41566-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-workers-in-safety-vests-inspecting-solar-panels-41571-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-big-truck-driving-on-the-highway-41576-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-cargo-ship-loading-at-a-port-41574-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-yellow-dumper-truck-working-on-a-construction-site-41582-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-excavator-loading-a-truck-with-dirt-41585-large.mp4"
];

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = http.request(url, { method: 'HEAD' }, (res) => {
      resolve({ url, statusCode: res.statusCode });
    });
    req.on('error', (err) => {
      resolve({ url, statusCode: 500, error: err.message });
    });
    req.end();
  });
}

Promise.all(urls.map(checkUrl)).then((results) => {
  console.log(JSON.stringify(results, null, 2));
});
