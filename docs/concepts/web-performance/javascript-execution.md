---
title: "JavaScript execution"
group: "Running"
order: 1
summary: Reduce JavaScript execution time to improve page responsiveness and interaction speed
status: imported
---

## What This Means

Long JavaScript execution time occurs when your scripts take too long to parse, compile, and execute, blocking the browser's main thread and preventing it from responding to user interactions. JavaScript is single-threaded, meaning the browser can't do anything else (like responding to clicks or rendering) while executing JavaScript code.

### How JavaScript Blocking Works

**The Main Thread Problem:**

1. Browser downloads JavaScript file
2. Parses and compiles the code
3. Executes the code on main thread
4. **Main thread is blocked** - no user interactions possible
5. User experiences lag, freezing, or unresponsive page
6. After execution completes, page becomes responsive

**Example of Blocking JavaScript:**

```javascript
// This blocks the main thread for several seconds
function processLargeDataset() {
    let data = [];
    // Heavy computation - blocks everything
    for (let i = 0; i < 1000000; i++) {
        data.push(Math.random() * i);
        data.sort();
    }
    return data;
}

// Page freezes while this runs
processLargeDataset();
```

### Impact on Your Business

**User Experience Impact:**
- **Laggy interactions** - Buttons don't respond immediately
- **Frozen pages** - Users can't scroll or click during execution
- **Poor INP (Interaction to Next Paint)** - Slow response to user input
- **Frustrated users** - Perception of broken or slow site
- **Higher bounce rates** - Users leave before page becomes usable

**Performance Metrics:**
- **Total Blocking Time (TBT)** - Time page is unresponsive
- **Interaction to Next Paint (INP)** - Delay before visual response
- **First Input Delay (FID)** - Time until first interaction works
- **Time to Interactive (TTI)** - When page becomes fully usable

**Business Consequences:**
- Pinterest reduced JavaScript execution, increased search engine traffic by 15%
- Mobify reduced homepage load time by 50%, saw 1.11% increase in conversions
- Every 100ms improvement in load time increased conversions by 1% for Walmart

## How to Diagnose

### Method 1: Chrome DevTools Performance Tab

1. Open DevTools (`F12`)
2. Go to **Performance** tab
3. Click **Record** (circle icon)
4. Reload page or interact with site
5. Click **Stop**
6. Look for **Long Tasks** (tasks over 50ms)

**What to Look For:**

**Problem Indicators:**
- Yellow "Scripting" blocks over 50ms
- Red triangles (long tasks)
- Large gaps where main thread is busy
- "Evaluate Script" taking hundreds of milliseconds

**Color Guide:**
- Yellow = JavaScript execution
- Purple = Rendering and painting
- Green = Painting
- Gray = Other

### Method 2: Google PageSpeed Insights

1. Visit [PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter your URL
3. Click **Analyze**
4. Look for JavaScript warnings

**Check For:**
```
Diagnostics
⚠ Minimize main-thread work - 4.2s
⚠ Reduce JavaScript execution time - 2.8s
⚠ Avoid long main-thread tasks
```

### Method 3: Lighthouse

1. Open DevTools (`F12`)
2. Go to **Lighthouse** tab
3. Select **Performance**
4. Click **Analyze page load**

**Look For:**
- "Reduce JavaScript execution time"
- "Minimize main-thread work"
- "Avoid long main-thread tasks"
- Scripts with high execution time

### Method 4: Coverage Tool

1. Open DevTools (`F12`)
2. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows)
3. Type "Coverage"
4. Click **Show Coverage**
5. Reload page

**Analyze Results:**
- Red bars = unused JavaScript (wasted execution time)
- Large files with high unused percentage
- Identify code that shouldn't execute on page load

### Method 5: JavaScript Profiler

1. Open DevTools (`F12`)
2. Go to **Performance** tab
3. Check "Enable advanced paint instrumentation"
4. Record performance
5. Select JavaScript section
6. Click **Bottom-Up** or **Call Tree** tab

**Identify:**
- Functions consuming most execution time
- Third-party scripts taking too long
- Inefficient loops or algorithms

## General Fixes

### Fix 1: Code Splitting

**Split large bundles into smaller chunks:**

```javascript
// BEFORE: Everything loaded upfront
import { Chart } from './chart.js';
import { Analytics } from './analytics.js';
import { Dashboard } from './dashboard.js';

// AFTER: Load only what's needed
// Modern dynamic import
button.addEventListener('click', async () => {
    const { Chart } = await import('./chart.js');
    new Chart(data);
});

// Webpack code splitting
import(/* webpackChunkName: "analytics" */ './analytics.js')
    .then(module => {
        const Analytics = module.default;
        new Analytics();
    });
```

**React lazy loading:**

```javascript
import React, { lazy, Suspense } from 'react';

// BEFORE: All components loaded immediately
import HeavyComponent from './HeavyComponent';

// AFTER: Load component only when needed
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HeavyComponent />
        </Suspense>
    );
}
```

### Fix 2: Defer Third-Party Scripts

**Load analytics and widgets asynchronously:**

```html
<!-- BEFORE: Blocks main thread -->
<script src="https://www.google-analytics.com/analytics.js"></script>
<script src="https://cdn.example.com/widget.js"></script>

<!-- AFTER: Non-blocking -->
<script async src="https://www.google-analytics.com/analytics.js"></script>
<script async src="https://cdn.example.com/widget.js"></script>

<!-- OR load after page interactive -->
<script>
window.addEventListener('load', function() {
    // Load non-critical scripts after page load
    var script = document.createElement('script');
    script.src = 'https://cdn.example.com/widget.js';
    document.body.appendChild(script);
});
</script>
```

### Fix 3: Web Workers for Heavy Computation

**Move intensive tasks off main thread:**

```javascript
// main.js - Main thread stays responsive
const worker = new Worker('worker.js');

worker.postMessage({ data: largeDataset });

worker.onmessage = function(event) {
    console.log('Result:', event.data);
    // Update UI with results
};

// worker.js - Runs in background thread
self.onmessage = function(event) {
    const data = event.data;

    // Heavy computation here doesn't block main thread
    let result = processLargeDataset(data);

    self.postMessage(result);
};

function processLargeDataset(data) {
    // Intensive calculations
    return data.map(item => {
        return complexCalculation(item);
    });
}
```

### Fix 4: Optimize Loops and Algorithms

**Replace inefficient code:**

```javascript
// BEFORE: O(n²) - Very slow
function findDuplicates(arr) {
    let duplicates = [];
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                duplicates.push(arr[i]);
            }
        }
    }
    return duplicates;
}

// AFTER: O(n) - Much faster
function findDuplicates(arr) {
    const seen = new Set();
    const duplicates = new Set();

    for (const item of arr) {
        if (seen.has(item)) {
            duplicates.add(item);
        }
        seen.add(item);
    }

    return Array.from(duplicates);
}
```

### Fix 5: Debounce and Throttle Events

**Limit how often functions execute:**

```javascript
// BEFORE: Runs on every scroll (hundreds of times)
window.addEventListener('scroll', function() {
    console.log('Scroll position:', window.scrollY);
    updateNavigation();
});

// AFTER: Throttle - Runs at most once per 100ms
function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall >= delay) {
            lastCall = now;
            func(...args);
        }
    };
}

window.addEventListener('scroll', throttle(function() {
    console.log('Scroll position:', window.scrollY);
    updateNavigation();
}, 100));

// Debounce - Runs once after user stops typing
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

searchInput.addEventListener('input', debounce(function(e) {
    performSearch(e.target.value);
}, 300));
```

### Fix 6: Use requestAnimationFrame

**Schedule DOM updates efficiently:**

```javascript
// BEFORE: Forces layout recalculation multiple times
function updatePositions() {
    elements.forEach(el => {
        el.style.top = calculateTop(el) + 'px'; // Layout thrashing
    });
}

// AFTER: Batch updates in animation frame
function updatePositions() {
    // Read all positions first
    const positions = elements.map(el => calculateTop(el));

    // Then write all at once in animation frame
    requestAnimationFrame(() => {
        elements.forEach((el, i) => {
            el.style.top = positions[i] + 'px';
        });
    });
}
```

### Fix 7: Tree Shaking and Dead Code Elimination

**Remove unused code from bundles:**

```javascript
// Webpack configuration
module.exports = {
    mode: 'production', // Enables tree shaking
    optimization: {
        usedExports: true,
        minimize: true,
    },
};

// Package.json
{
    "sideEffects": false // Tells bundler all files are side-effect free
}

// Use ES6 imports (not CommonJS)
// GOOD: Tree-shakeable
import { specific, functions } from 'library';

// BAD: Imports entire library
const library = require('library');
```

### Fix 8: Lazy Load Images and Media

**Reduce initial JavaScript processing:**

```html
<!-- Native lazy loading -->
<img src="image.jpg" loading="lazy" alt="Description">

<!-- Intersection Observer for custom lazy loading -->
<script>
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    observer.observe(img);
});
</script>
```

## Verification

After optimizing JavaScript execution:

### Test 1: Performance Tab

1. Record performance profile
2. Look for shorter yellow blocks
3. Fewer red triangle warnings (long tasks)
4. Main thread less congested

### Test 2: PageSpeed Insights

1. Re-run analysis
2. "Reduce JavaScript execution time" warning should improve
3. Total Blocking Time should decrease
4. Performance score should increase

### Test 3: Lighthouse

1. Run Lighthouse audit
2. Check "Minimize main-thread work" metric
3. Total JavaScript execution time should be lower
4. Number of long tasks should decrease

### Test 4: Real User Monitoring

1. Implement RUM tools (like Google Analytics)
2. Monitor INP metrics
3. Track Time to Interactive
4. Measure real-world performance

## Common Mistakes

1. **Over-optimizing** - Don't sacrifice code quality for marginal gains
2. **Breaking features** - Test thoroughly after optimization
3. **Ignoring mobile** - Mobile devices have weaker CPUs
4. **Not profiling first** - Optimize based on data, not assumptions
5. **Adding more dependencies** - Each library adds execution time
6. **Premature optimization** - Focus on biggest bottlenecks first
7. **Forgetting caching** - Cache compiled/processed results
8. **Not monitoring production** - Performance can regress over time
