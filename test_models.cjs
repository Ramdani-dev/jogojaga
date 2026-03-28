const https = require('https');

const API_KEY = "AIzaSyDVmWkIKneuB2meJ1qbo0F2rjDGQ2qJPfI";
const options = {
  hostname: 'generativelanguage.googleapis.com',
  path: `/v1beta/models?key=${API_KEY}`,
  method: 'GET'
};

const req = https.request(options, res => {
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      if (parsed.models) {
        console.log("AVAILABLE MODELS FOR THIS KEY:");
        parsed.models.forEach(m => {
          if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
            console.log(" - " + m.name + " (" + m.version + ")");
          }
        });
      } else {
        console.log("RAW RESPONSE:", data);
      }
    } catch(e) {
      console.log("ERROR PARSING", e, data);
    }
  });
});

req.on('error', error => {
  console.error(error);
});

req.end();
