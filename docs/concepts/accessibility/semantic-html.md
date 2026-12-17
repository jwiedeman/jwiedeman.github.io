---
title: "Semantic HTML"
group: "Reading and content"
order: 7
terms: ["semantic HTML"]
summary: Use proper semantic HTML elements to improve accessibility, SEO, and code maintainability
status: imported
---

## What This Means

Semantic HTML uses elements that clearly describe their meaning and purpose (like `<header>`, `<nav>`, `<article>`, `<button>`) instead of generic containers (`<div>`, `<span>`) for everything. When websites use generic elements instead of semantic ones, screen readers can't understand page structure, keyboard navigation breaks, SEO suffers, and maintaining code becomes difficult.

### The Difference Between Semantic and Non-Semantic HTML

**Non-Semantic HTML (Bad):**

```html
<!-- No meaning - just styled divs -->
<div class="header">
    <div class="logo">Company Name</div>
    <div class="menu">
        <div class="menu-item">Home</div>
        <div class="menu-item">About</div>
        <div class="menu-item" onclick="navigate()">Contact</div>
    </div>
</div>

<div class="main-content">
    <div class="post">
        <div class="title">Article Title</div>
        <div class="content">Article content...</div>
    </div>
</div>

<div class="footer">
    Copyright 2025
</div>
```

**Semantic HTML (Good):**

```html
<!-- Clear meaning and structure -->
<header>
    <h1>Company Name</h1>
    <nav>
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>
    </nav>
</header>

<main>
    <article>
        <h2>Article Title</h2>
        <p>Article content...</p>
    </article>
</main>

<footer>
    <p>Copyright 2025</p>
</footer>
```

### Impact on Your Business

**Accessibility Impact:**
- **Screen readers confused** - Can't navigate page structure
- **Keyboard navigation broken** - Divs aren't focusable or interactive
- **Missing landmarks** - Users can't jump to sections
- **Legal risk** - ADA/WCAG compliance violations
- **Lost customers** - 15% of users have some form of disability

**SEO Consequences:**
- **Lower rankings** - Search engines rely on semantic structure
- **Poor content understanding** - Harder for Google to parse meaning
- **Reduced rich snippets** - Missing structured data opportunities
- **Crawlability issues** - Bots can't identify important content

**Development Impact:**
- **Harder maintenance** - Unclear code structure
- **Larger CSS files** - Need classes for everything
- **More JavaScript** - Must add behavior manually
- **Team confusion** - Other developers can't understand structure

**Real-World Stats:**
- 70% of websites fail basic accessibility tests
- Semantic HTML can improve SEO rankings by 20-30%
- Accessibility lawsuits increased 177% in recent years
- Screen reader users are 2x more likely to convert if site is accessible

## How to Diagnose

### Method 1: Browser DevTools Accessibility Tree

1. Open DevTools (`F12`)
2. Go to **Elements** tab
3. Click **Accessibility** panel (may need to enable in settings)
4. Inspect elements

**What to Look For:**

**Problems:**
```html
<!-- Generic element has no semantic role -->
<div class="button" onclick="submit()">Submit</div>
Role: generic (no meaning)

<!-- Missing landmark regions -->
<div class="header">...</div>
Role: generic (should be banner)
```

**Good:**
```html
<button>Submit</button>
Role: button (meaningful, interactive)

<header>...</header>
Role: banner (landmark region)
```

### Method 2: WAVE Browser Extension

1. Install [WAVE Extension](https://wave.webaim.org/extension/)
2. Visit your page
3. Click WAVE icon
4. Review errors

**Check For:**
- "Empty button" errors
- "Missing form label" errors
- "Suspicious link text"
- "Broken ARIA reference"
- Structural issues

### Method 3: Lighthouse Accessibility Audit

1. Open DevTools (`F12`)
2. Go to **Lighthouse** tab
3. Check **Accessibility**
4. Click **Generate report**

**Look For:**
```
Accessibility Issues:
⚠ Buttons do not have an accessible name
⚠ Links do not have a discernible name
⚠ Document does not have a main landmark
⚠ [role]s do not have all required [aria-*] attributes
```

### Method 4: Manual Code Review

**Scan HTML for these anti-patterns:**

```html
<!-- BAD: Div button -->
<div class="button" onclick="handleClick()">Click me</div>

<!-- BAD: Span link -->
<span class="link" onclick="navigate()">Click here</span>

<!-- BAD: Div as heading -->
<div class="heading">Section Title</div>

<!-- BAD: Table made from divs -->
<div class="table">
    <div class="row">
        <div class="cell">Data</div>
    </div>
</div>

<!-- BAD: No semantic structure -->
<div class="container">
    <div class="content">Everything is divs</div>
</div>
```

### Method 5: Screen Reader Test

1. Enable screen reader:
   - **Windows:** NVDA (free) or JAWS
   - **Mac:** VoiceOver (`Cmd+F5`)
   - **Mobile:** TalkBack (Android) or VoiceOver (iOS)
2. Navigate your site
3. Try to complete tasks

**Listen for:**
- "clickable" or "button" announcements
- Landmark region announcements
- Heading navigation working
- Proper element identification

## General Fixes

### Fix 1: Use Semantic HTML Elements

**Replace generic elements with semantic ones:**

```html
<!-- BEFORE: All divs -->
<div class="header">
    <div class="nav">
        <div class="nav-item">Home</div>
    </div>
</div>
<div class="main">
    <div class="post">Content</div>
</div>
<div class="sidebar">Related</div>
<div class="footer">Copyright</div>

<!-- AFTER: Semantic elements -->
<header>
    <nav>
        <ul>
            <li><a href="/">Home</a></li>
        </ul>
    </nav>
</header>
<main>
    <article>Content</article>
</main>
<aside>Related</aside>
<footer>Copyright</footer>
```

### Fix 2: Use Button Elements for Interactions

**Replace clickable divs with buttons:**

```html
<!-- BEFORE: Div "button" (inaccessible) -->
<div class="btn" onclick="submitForm()">Submit</div>
<div class="icon-btn" onclick="toggleMenu()">☰</div>

<!-- AFTER: Real buttons (accessible) -->
<button type="button" onclick="submitForm()">Submit</button>
<button type="button" aria-label="Toggle menu" onclick="toggleMenu()">☰</button>

<!-- For form submissions -->
<button type="submit">Submit Form</button>

<!-- For links styled as buttons -->
<a href="/signup" class="button-style">Sign Up</a>
```

### Fix 3: Use Proper Heading Hierarchy

**Organize content with h1-h6:**

```html
<!-- BEFORE: Styled divs (no structure) -->
<div class="page-title">Page Title</div>
<div class="section-title">Section 1</div>
<div class="subsection-title">Subsection 1.1</div>
<div class="section-title">Section 2</div>

<!-- AFTER: Proper heading hierarchy -->
<h1>Page Title</h1>
<section>
    <h2>Section 1</h2>
    <h3>Subsection 1.1</h3>
</section>
<section>
    <h2>Section 2</h2>
</section>

<!-- Rules: -->
<!-- - One h1 per page -->
<!-- - Don't skip levels (h1 -> h3) -->
<!-- - Headings describe content -->
<!-- - Use CSS for styling, not heading level -->
```

### Fix 4: Use Semantic Landmark Regions

**Structure page with landmarks:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Semantic Page</title>
</head>
<body>
    <!-- Banner landmark -->
    <header>
        <h1>Site Title</h1>
        <!-- Navigation landmark -->
        <nav aria-label="Main navigation">
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
            </ul>
        </nav>
    </header>

    <!-- Main landmark (required) -->
    <main>
        <!-- Article landmark -->
        <article>
            <h2>Article Title</h2>
            <p>Content...</p>
        </article>

        <!-- Complementary landmark -->
        <aside aria-label="Related content">
            <h3>Related Articles</h3>
        </aside>
    </main>

    <!-- Contentinfo landmark -->
    <footer>
        <p>Copyright 2025</p>
        <!-- Second navigation -->
        <nav aria-label="Footer navigation">
            <ul>
                <li><a href="/privacy">Privacy</a></li>
            </ul>
        </nav>
    </footer>
</body>
</html>
```

### Fix 5: Use Lists for Navigation

**Proper list markup:**

```html
<!-- BEFORE: Div soup -->
<div class="menu">
    <div class="menu-item"><a href="/">Home</a></div>
    <div class="menu-item"><a href="/about">About</a></div>
    <div class="menu-item"><a href="/contact">Contact</a></div>
</div>

<!-- AFTER: Semantic list -->
<nav aria-label="Main navigation">
    <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
    </ul>
</nav>

<!-- Remove list styling with CSS if needed -->
<style>
nav ul {
    list-style: none;
    padding: 0;
    margin: 0;
}
nav li {
    display: inline-block;
}
</style>
```

### Fix 6: Use Proper Form Elements

**Semantic form structure:**

```html
<!-- BEFORE: Div inputs (broken) -->
<div class="form">
    <div class="label">Email:</div>
    <div class="input" contenteditable="true"></div>
    <div class="button" onclick="submit()">Submit</div>
</div>

<!-- AFTER: Proper form elements -->
<form action="/submit" method="post">
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    <button type="submit">Submit</button>
</form>

<!-- Grouped fields -->
<form>
    <fieldset>
        <legend>Shipping Address</legend>
        <label for="street">Street:</label>
        <input type="text" id="street" name="street">

        <label for="city">City:</label>
        <input type="text" id="city" name="city">
    </fieldset>
</form>
```

### Fix 7: Use Tables for Tabular Data

**Proper table structure:**

```html
<!-- BEFORE: Div table (inaccessible) -->
<div class="table">
    <div class="row">
        <div class="cell">Name</div>
        <div class="cell">Age</div>
    </div>
    <div class="row">
        <div class="cell">John</div>
        <div class="cell">30</div>
    </div>
</div>

<!-- AFTER: Semantic table -->
<table>
    <caption>User Information</caption>
    <thead>
        <tr>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>John</td>
            <td>30</td>
        </tr>
    </tbody>
</table>

<!-- Note: Use tables ONLY for data, not layout -->
```

### Fix 8: Use Time Element for Dates

**Semantic date/time markup:**

```html
<!-- BEFORE: Plain text -->
<div class="date">Published on March 15, 2025</div>

<!-- AFTER: Time element -->
<p>Published on <time datetime="2025-03-15">March 15, 2025</time></p>

<!-- With time -->
<time datetime="2025-03-15T14:30:00">March 15, 2025 at 2:30 PM</time>

<!-- Relative time -->
<time datetime="2025-03-15" title="March 15, 2025">2 days ago</time>
```

## Verification

After implementing semantic HTML:

### Test 1: Lighthouse Audit

1. Run Lighthouse accessibility audit
2. Score should improve
3. Structural warnings should disappear

### Test 2: WAVE Extension

1. Run WAVE scan
2. Check for reduced errors
3. Verify proper landmark regions

### Test 3: Screen Reader Test

1. Enable screen reader
2. Navigate by landmarks (header, nav, main)
3. Navigate by headings
4. Interact with buttons/forms
5. Everything should work without mouse

### Test 4: HTML Validator

1. Visit [W3C Validator](https://validator.w3.org/)
2. Enter your URL
3. Check for errors
4. Validate semantic structure

## Common Mistakes

1. **Divs for everything** - Use semantic elements first
2. **Skipping heading levels** - h1 -> h3 breaks hierarchy
3. **Multiple h1s** - One h1 per page (usually)
4. **Buttons that are links** - Use `<a>` for navigation
5. **Links that are buttons** - Use `<button>` for actions
6. **Missing main landmark** - Every page needs `<main>`
7. **Overusing ARIA** - Semantic HTML often eliminates need
8. **Tables for layout** - Use CSS Grid/Flexbox instead
