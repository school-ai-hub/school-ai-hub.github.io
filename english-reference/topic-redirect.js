const destination = document.querySelector('#topic-destination');
const worldTopics = new Set(['food', 'homes', 'daily', 'sports', 'greetings', 'weather', 'laws', 'daylight', 'languages', 'shopping', 'stories']);
const topic = window.location.hash.slice(1);
const path = destination.hash === '#world' && worldTopics.has(topic)
  ? `./world-${topic}.html`
  : destination.href;

window.location.replace(path);
