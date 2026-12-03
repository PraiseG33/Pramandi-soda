// Use Vue's compiler-included build because this project mounts the existing
// HTML page as an in-DOM Vue template. The runtime-only build leaves v-cloak
// in place and produces a blank page.
import * as Vue from 'vue/dist/vue.esm-bundler.js';
import * as THREE from 'three';
import './style.css';

// The existing app logic is retained and reads these globals.
window.Vue = Vue;
window.THREE = THREE;

// Load only after the globals above are available.
import('./app.js').catch((error) => {
  console.error('Pramadi app failed to start:', error);
  document.documentElement.classList.add('app-start-error');
});
