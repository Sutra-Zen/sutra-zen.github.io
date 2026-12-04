import {publicGameDestination} from './routing.js?v=single-painted-world-1';
// Replace retains browser Back behavior and old chapter/region bookmarks.
location.replace(publicGameDestination(location.href));
