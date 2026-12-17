---
title: "DOM size"
group: "Running"
order: 5
summary: Diagnose and fix excessive DOM size issues that slow down rendering, increase memory usage, and degrade performance
status: imported
---

## What This Means

DOM (Document Object Model) size refers to the number of HTML elements (nodes) on your webpage. An excessive DOM size occurs when your page contains too many HTML elements, creating performance bottlenecks during rendering, layout calculations, and JavaScript execution.

### DOM Size Thresholds

**Lighthouse Criteria:**
- **Good:** < 800 total DOM nodes
- **Warning:** 800-1,400 DOM nodes
- **Poor:** > 1,400 DOM nodes

**Additional Metrics:**
- **Maximum depth:** < 32 levels
- **Parent node children:** < 60 child elements
- **Total nodes warning:** > 1,500 nodes significantly impacts performance

### Impact on Your Business

**Performance Impact:**
- Slower initial page rendering
- Increased memory consumption
- Slower JavaScript DOM queries
- Longer style recalculation time
- Janky scrolling and animations
- Poor performance on mobile devices

**User Experience:**
- Pages feel sluggish and unresponsive
- Delayed interactions (affects INP)
- Longer page load times
- Browser may become unresponsive
- Higher battery drain on mobile devices

**Core Web Vitals:**
- Negatively affects Largest Contentful Paint (LCP)
- Increases First Input Delay (FID) and INP
- Contributes to Cumulative Layout Shift (CLS)
- Can prevent achieving "Good" status

**Technical Consequences:**
- Higher memory usage (can crash on low-end devices)
- Slower DOM manipulation
- Inefficient CSS selector matching
- Increased browser painting time
- Larger HTML payload

## How to Diagnose

### Method 1: Lighthouse Audit (Recommended)

1. Open Chrome DevTools (`F12`)
2. Navigate to "Lighthouse" tab
3. Select "Performance" category
4. Click "Generate report"
5. Scroll to "Diagnostics" section
6. Look for "Avoid an excessive DOM size" audit

**What to Look For:**
- Total DOM elements count
- Maximum DOM depth
- Maximum child elements
- Specific elements with many children
- Severity level (warning/error)

### Method 2: Chrome DevTools Console

1. Open Chrome DevTools (`F12`)
2. Navigate to "Console" tab
3. Run this command:
   ```javascript
   document.querySelectorAll('*').length
   ```
4. Check the count of all elements

**Advanced Analysis:**
```javascript
// Get detailed DOM statistics
function analyzeDOMSize() {
  const allElements = document.querySelectorAll('*');
  const depths = [];

  allElements.forEach(el => {
    let depth = 0;
    let parent = el.parentElement;
    while (parent) {
      depth++;
      parent = parent.parentElement;
    }
    depths.push(depth);
  });

  console.log({
    totalElements: allElements.length,
    maxDepth: Math.max(...depths),
    avgDepth: (depths.reduce((a, b) => a + b) / depths.length).toFixed(2)
  });

  // Find elements with most children
  const parents = Array.from(allElements)
    .map(el => ({ el, childCount: el.children.length }))
    .filter(item => item.childCount > 30)
    .sort((a, b) => b.childCount - a.childCount)
    .slice(0, 5);

  console.table(parents.map(p => ({
    tag: p.el.tagName,
    class: p.el.className,
    children: p.childCount
  })));
}

analyzeDOMSize();
```

### Method 3: Performance Monitor

1. Open Chrome DevTools (`F12`)
2. Press `Cmd/Ctrl + Shift + P`
3. Type "Show Performance Monitor"
4. Watch "DOM Nodes" counter in real-time
5. Interact with page to see how it grows

**What to Look For:**
- Starting DOM node count
- Growth during page interaction
- Memory usage correlation
- Sudden spikes in node count

### Method 4: Elements Panel

1. Open Chrome DevTools (`F12`)
2. Navigate to "Elements" tab
3. Visually inspect the DOM tree
4. Look for:
   - Deep nesting (many indentation levels)
   - Large lists without virtualization
   - Repeated template structures
   - Hidden content creating unnecessary nodes

### Method 5: PageSpeed Insights

1. Visit [PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter your URL
3. Review diagnostics section
4. Look for "Avoid an excessive DOM size"

**What to Look For:**
- Total element count
- Comparison to threshold
- Mobile vs desktop differences
- Impact on other metrics

## General Fixes

### Fix 1: Implement Virtual Scrolling

**For long lists, only render visible items:**

1. **Use a virtual scrolling library:**
   ```javascript
   // React example with react-window
   import { FixedSizeList } from 'react-window';

   function ItemList({ items }) {
     return (
       <FixedSizeList
         height={600}
         itemCount={items.length}
         itemSize={50}
         width="100%"
       >
         {({ index, style }) => (
           <div style={style}>
             {items[index].name}
           </div>
         )}
       </FixedSizeList>
     );
   }
   ```

2. **Vanilla JavaScript intersection observer approach:**
   ```javascript
   // Load items as they come into view
   const itemContainer = document.querySelector('.items');
   const items = [...1000 items...];
   const itemsPerPage = 20;
   let currentPage = 0;

   function renderItems(page) {
     const start = page * itemsPerPage;
     const end = start + itemsPerPage;
     const fragment = document.createDocumentFragment();

     items.slice(start, end).forEach(item => {
       const div = document.createElement('div');
       div.textContent = item.name;
       div.className = 'item';
       fragment.appendChild(div);
     });

     itemContainer.appendChild(fragment);
   }

   // Sentinel element to trigger loading
   const sentinel = document.createElement('div');
   sentinel.className = 'sentinel';
   itemContainer.appendChild(sentinel);

   const observer = new IntersectionObserver((entries) => {
     if (entries[0].isIntersecting) {
       currentPage++;
       renderItems(currentPage);
     }
   });

   observer.observe(sentinel);
   renderItems(0); // Initial load
   ```

### Fix 2: Use Pagination

**Split content across multiple pages:**

1. **Server-side pagination:**
   ```html
   <!-- Display 20 items per page -->
   <div class="products">
     <!-- Only 20 product cards rendered -->
   </div>

   <div class="pagination">
     <a href="?page=1">1</a>
     <a href="?page=2">2</a>
     <a href="?page=3">3</a>
   </div>
   ```

2. **Client-side pagination:**
   ```javascript
   function setupPagination(items, itemsPerPage = 20) {
     let currentPage = 1;
     const totalPages = Math.ceil(items.length / itemsPerPage);

     function renderPage(page) {
       const start = (page - 1) * itemsPerPage;
       const end = start + itemsPerPage;
       const pageItems = items.slice(start, end);

       const container = document.querySelector('.items');
       container.innerHTML = '';

       pageItems.forEach(item => {
         const div = document.createElement('div');
         div.textContent = item.name;
         container.appendChild(div);
       });

       updatePaginationControls(page, totalPages);
     }

     return { renderPage, totalPages };
   }
   ```

### Fix 3: Remove Unnecessary Elements

**Audit and simplify your HTML:**

1. **Remove empty elements:**
   ```html
   <!-- Bad - unnecessary wrapper divs -->
   <div>
     <div>
       <div>
         <p>Content</p>
       </div>
     </div>
   </div>

   <!-- Good - simplified -->
   <p>Content</p>
   ```

2. **Consolidate similar elements:**
   ```html
   <!-- Bad - multiple elements for styling -->
   <div class="card">
     <div class="card-border">
       <div class="card-padding">
         <div class="card-content">Content</div>
       </div>
     </div>
   </div>

   <!-- Good - single element with CSS -->
   <div class="card">Content</div>
   ```

   ```css
   .card {
     padding: 1rem;
     border: 1px solid #ccc;
   }
   ```

3. **Use CSS instead of HTML for visual effects:**
   ```html
   <!-- Bad - using elements for decoration -->
   <div class="button">
     <span class="icon-left"></span>
     <span class="text">Click me</span>
     <span class="icon-right"></span>
   </div>

   <!-- Good - use CSS pseudo-elements -->
   <button class="button">Click me</button>
   ```

   ```css
   .button::before {
     content: '←';
     margin-right: 0.5em;
   }
   .button::after {
     content: '→';
     margin-left: 0.5em;
   }
   ```

### Fix 4: Lazy Load Off-Screen Content

**Don't render content until it's needed:**

1. **Lazy load accordion/tab content:**
   ```javascript
   // Don't render tab content until tab is clicked
   document.querySelectorAll('.tab-button').forEach(button => {
     button.addEventListener('click', function() {
       const tabId = this.dataset.tab;
       const tabContent = document.getElementById(tabId);

       if (!tabContent.hasAttribute('data-loaded')) {
         loadTabContent(tabId);
         tabContent.setAttribute('data-loaded', 'true');
       }
     });
   });
   ```

2. **Lazy load modal content:**
   ```javascript
   // Render modal only when opened
   function openModal(modalId) {
     const modal = document.getElementById(modalId);

     if (!modal.querySelector('.modal-content').innerHTML) {
       const content = generateModalContent(modalId);
       modal.querySelector('.modal-content').innerHTML = content;
     }

     modal.classList.add('open');
   }
   ```

3. **Defer rendering below-fold content:**
   ```javascript
   // Use Intersection Observer to render when in viewport
   const lazyContainers = document.querySelectorAll('.lazy-render');

   const observer = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         const container = entry.target;
         const template = container.querySelector('template');
         if (template) {
           container.appendChild(template.content.cloneNode(true));
           template.remove();
         }
         observer.unobserve(container);
       }
     });
   });

   lazyContainers.forEach(container => observer.observe(container));
   ```

### Fix 5: Optimize Framework Components

**Framework-specific optimizations:**

1. **React - use key prop correctly:**
   ```javascript
   // Helps React reuse DOM nodes efficiently
   {items.map(item => (
     <Item key={item.id} data={item} />
   ))}
   ```

2. **React - memoize components:**
   ```javascript
   // Prevent unnecessary re-renders
   const Item = React.memo(({ data }) => {
     return <div>{data.name}</div>;
   });
   ```

3. **Vue - use v-show instead of v-if for toggled content:**
   ```vue
   <!-- v-if removes from DOM, v-show just hides -->
   <!-- Use v-show if toggled frequently -->
   <div v-show="isVisible">Content</div>
   ```

4. **Avoid rendering entire datasets:**
   ```javascript
   // Bad - renders all 10,000 items
   {allItems.map(item => <Item key={item.id} {...item} />)}

   // Good - only render visible items
   {visibleItems.slice(0, 50).map(item => <Item key={item.id} {...item} />)}
   ```

### Fix 6: Reduce Nesting Depth

**Flatten your DOM structure:**

1. **Avoid deep nesting:**
   ```html
   <!-- Bad - 8 levels deep -->
   <div class="wrapper">
     <div class="container">
       <div class="row">
         <div class="col">
           <div class="card">
             <div class="card-body">
               <div class="content">
                 <p>Text</p>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>

   <!-- Good - 3 levels deep -->
   <div class="container">
     <div class="card">
       <p>Text</p>
     </div>
   </div>
   ```

2. **Use CSS Grid/Flexbox instead of nested layouts:**
   ```css
   /* Instead of nested divs for layout */
   .container {
     display: grid;
     grid-template-columns: repeat(3, 1fr);
     gap: 1rem;
   }
   ```

### Fix 7: Clean Up Hidden Content

**Remove or defer hidden content:**

1. **Don't include hidden content in initial HTML:**
   ```html
   <!-- Bad - includes all tab content upfront -->
   <div class="tabs">
     <div class="tab-content" style="display: none;">...</div>
     <div class="tab-content" style="display: none;">...</div>
     <div class="tab-content active">...</div>
   </div>

   <!-- Good - load tab content on demand -->
   <div class="tabs">
     <div class="tab-content active">...</div>
   </div>
   ```

2. **Remove elements from DOM when not needed:**
   ```javascript
   // Remove modal from DOM when closed
   function closeModal() {
     const modal = document.querySelector('.modal');
     modal.remove(); // Actually remove from DOM
   }
   ```

## Verification

After implementing fixes:

1. **Re-run Lighthouse:**
   - Should show fewer than 1,400 nodes
   - Check max depth < 32
   - Verify children per parent < 60
   - Confirm "Avoid excessive DOM size" passes

2. **Check in console:**
   ```javascript
   console.log('Total DOM nodes:', document.querySelectorAll('*').length);
   ```
   - Should be significantly reduced
   - Monitor on different pages

3. **Use Performance Monitor:**
   - Open Performance Monitor
   - Verify lower "DOM Nodes" count
   - Check memory usage reduction
   - Test interactions for responsiveness

4. **Test on mobile devices:**
   - Verify page loads faster
   - Check for smoother scrolling
   - Ensure no memory issues
   - Test on low-end devices

5. **Monitor Core Web Vitals:**
   - Check if LCP improved
   - Verify INP is better
   - Confirm overall performance score increase

## Common Mistakes

1. **Rendering entire dataset** - Use pagination or virtual scrolling
2. **Too many wrapper divs** - Simplify HTML structure
3. **Loading all tabs/accordions upfront** - Lazy load content
4. **Deep nesting** - Flatten DOM structure
5. **Not using virtualization for long lists** - Implement virtual scrolling
6. **Keeping hidden content in DOM** - Remove or defer
7. **Excessive framework component nesting** - Optimize component tree
8. **Using HTML for decoration** - Use CSS pseudo-elements
9. **Not cleaning up dynamically added content** - Remove when not needed
10. **Loading all product/article variations** - Render only what's visible
