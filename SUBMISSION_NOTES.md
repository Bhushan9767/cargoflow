# Submission Notes & Task Modifications
**Candidate Name:** Bhushan Dharmadhikari  
**Role:** Web Development (Role 05)  
**Project Name:** CargoFlow AI  

---

## 1. AI Usage & Context
* Gemini AI was used to generate the initial HTML boilerplate structure and assist in drafting the outline of the pages.
* However, the initial AI-generated UI had several issues: colors were inconsistent, CSS styles were fragmented across multiple conflicting files (style.css, styles.css, responsive.css, animations.css), Font Awesome icons were not loading properly, and the scripts were throwing console errors due to broken paths.

---

## 2. Modifications Made by Bhushan (Manual Edits & Rebuilds)

To elevate the project to a production-grade standard and resolve the broken components, I manually performed the following changes:

### A. UI Redesign & Color Theme Correction
* Transformed the UI from a generic, broken dark layout to a premium **Forest Green (`#1b4332`)** corporate light-theme.
* Unified the entire design system and layout rules inside a central stylesheet: [css/style.css](css/style.css).
* Cleared out all duplicate CSS files (`responsive.css` and `animations.css`) that were causing design conflicts.

### B. High-Fidelity Asset Replacements
* Replaced empty AI/SVG placeholders with real, high-resolution logistics photography from Unsplash:
  * Hero Section: Container port loading ship.
  * Driven by Expertise: Modern green delivery truck.
  * Services: Freight warehouses, cargo ships, and air cargo planes.
  * Team: Professional corporate headshots.
* Fixed the Font Awesome CDN implementation, replacing raw SVG code blocks with structured vector icons (`<i class="fas fa-..."></i>`) to ensure 100% correct rendering.

### C. Added New Section: "Meet Our Team of Logistics Experts"
* Manually created and structured a brand-new **Team Grid** section on the homepage:
  * **Header:** "Meet Our Team of Logistics Experts"
  * **Subtitle:** "Our Specialists"
  * **Description:** "Meet the engineering architects behind the CargoFlow AI logistics core engines."
  * **Content:** Added 3 professional profile cards for Operations, Supply Chain, and Integration Architect leads.

### D. Footer Link Adjustment (Qualification Compliance)
* Modified the footer notice `"Built for Digital Heroes Training Task"` to be an active hyperlink pointing directly to [https://digitalheroesco.com/](https://digitalheroesco.com/) as required by the live build submission rules.

### E. Script & Animation Refactoring
* Unified all responsive navbar toggles, pricing tier switch calculations, and map tracker animations inside a single file: [js/main.js](js/main.js).
* Eliminated console script path errors by disabling duplicate scripts (`navbar.js`, `form.js`, `animations.js`).
