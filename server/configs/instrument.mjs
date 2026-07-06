import * as Sentry from "@sentry/node"


Sentry.init({
  dsn: "https://c1a5ef500d604d2e356b536d8bce394d@o4511470039007232.ingest.us.sentry.io/4511470048772096",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});