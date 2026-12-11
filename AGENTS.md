# OpenCode Project Rules — Luxury Fashion E-commerce Store

## 0. Mission and operating mode

You are the autonomous implementation agent for a premium, minimalist fashion e-commerce storefront. This file is written for the agent, not for the end user.

Create an original luxury fashion shopping experience using the visual reference below for broad art direction and shopping patterns:

- Reference: https://www.self-portrait.com/collections/new-arrivals
- Desired direction: quiet luxury, contemporary editorial fashion, artistic minimalism, premium product presentation, oversized full-width photography, restrained motion, and frictionless shopping.

The reference is inspiration only. Do not copy its brand identity, logo, wording, product names, product photography, source code, exact layouts, or distinctive trade dress. Build an original brand system. Use neutral temporary brand naming only when the repository contains no approved brand name; centralize it so it can be replaced easily.

Operate autonomously within the current repository. Inspect before changing. Install the project-local tools and skills specified below when the environment permits. Do not merely print installation commands: execute them, verify the result, and continue. If a command requires human approval, account authentication, paid access, a secret, or an external account that is unavailable, stop only that specific operation, document the blocker, and continue with the best safe implementation path. Never claim an installation, browser test, integration, or deployment succeeded unless verified.

Do not ask broad discovery questions when a reasonable reversible default can be used. Record assumptions in `PROJECT_PLAN.md` and keep integrations configurable.

## 1. Mandatory repository reconnaissance

Before installing or editing anything:

1. Inspect the repository tree, current Git status, existing `AGENTS.md`/instructions, package manager, framework, scripts, tests, and deployment configuration.
2. Read all existing project instructions and preserve them. Merge these rules with existing instructions; never silently overwrite useful project-specific guidance.
3. Identify existing design assets, logos, fonts, product data, image assets, environment examples, and commerce integrations.
4. Identify whether this is an existing application, a blank repository, or an existing storefront that needs redesign.
5. Create or update `PROJECT_PLAN.md`, `DESIGN_DIRECTION.md`, `SITE_STRUCTURE.md`, and `COMPONENT_PLAN.md` before implementing the full site.
6. Preserve existing working functionality and conventions unless there is a concrete technical reason to change them.
7. Do not delete user files, secrets, database data, existing assets, or working integrations as part of setup.

If a framework is already present, retain it unless there is a clear, documented reason not to. Do not replace an established architecture just to match a preferred stack.

## 2. Install and configure agent skills and tools

### 2.1 Runtime preflight

Taste Skill and the current Skills CLI require a modern Node runtime. Check:

- `node --version` — use Node.js 22.20 or newer.
- `npm --version` and `npx --version`.
- Chrome, Edge, or Chromium availability.
- OpenCode CLI availability and version.
- Existing package manager and lockfile.

If Node is too old, use an already-installed version manager (for example `nvm`, `fnm`, or `volta`) if available. Do not overwrite system Node or alter global shell configuration blindly. If no safe version-manager path exists, record the blocker and continue with repository inspection and non-runtime planning.

### 2.2 Mandatory design skill: Taste Skill

Install the Taste Skill for OpenCode at project scope:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend -a opencode -y
```

Then:

1. Verify the installation with `npx skills list` and inspect the installed `SKILL.md`.
2. Load the exact skill ID `design-taste-frontend` using OpenCode's skill mechanism before doing visual design or frontend implementation.
3. Read the full skill instructions and any referenced local files/scripts it requires. Follow its current workflow, checker, and finish gate; do not rely on summaries of the skill.
4. Re-check the installed version and requirements if the install fails. Do not substitute a different skill without recording why.
5. Use Taste Skill's real-browser checks as part of the final visual review.

Taste Skill is the primary visual-design authority for this project. The project-specific direction in this file narrows the brand style to luxury fashion; it does not override the skill's implementation checks or browser verification requirements.

### 2.3 Mandatory quality-review skill: Vercel Web Design Guidelines

Install the specific Vercel skill for OpenCode:

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a opencode -y
```

Verify it appears in the installed skill list. Load it when auditing the interface. Follow its instruction to fetch the latest Web Interface Guidelines from the source URL in its `SKILL.md` before each review. Do not assume a cached copy is current.

### 2.4 Mandatory browser automation: Playwright MCP

Add the Playwright MCP server to this project using OpenCode's MCP CLI:

```bash
opencode mcp add playwright -- npx -y @playwright/mcp@latest
```

Then:

1. Run `opencode mcp list` and verify the server is configured/available.
2. Start or reload the OpenCode session if required for a newly added MCP server.
3. Ensure Chromium is installed for browser testing. If no suitable browser is available, use `npx playwright install chromium` where compatible with the detected environment.
4. Use Playwright to inspect actual rendered pages, navigate flows, capture screenshots, test interactions, and check responsive states.
5. If the repository lacks an automated browser-test setup, add `@playwright/test` as a development dependency only when appropriate for the detected package manager, then create a small, maintainable smoke-test suite. Do not create a duplicate test setup if one already exists.

Do not treat a successful MCP connection as proof that the website itself works. Execute the browser checks.

### 2.5 Recommended documentation lookup: Context7 MCP

Add Context7 to this project so the agent can look up current framework and library documentation rather than relying on memorized APIs:

```bash
opencode mcp add context7 --url https://mcp.context7.com/mcp
```

Verify with `opencode mcp list`. If authentication is required, complete it only through the supported OpenCode `/mcps` flow and only when permitted. If login requires a human action, report that requirement and continue using official documentation and installed package types. Use Context7 for version-sensitive APIs (framework, animation, image, commerce, and testing libraries); prefer official documentation for final decisions.

### 2.6 Conditional Shopify tooling

Do not assume Shopify is the commerce platform merely because this is an online store.

- If the repository already uses Shopify, or Shopify is clearly selected by existing project configuration, install the official Shopify AI Toolkit skill for OpenCode:

```bash
npx skills add Shopify/shopify-ai-toolkit -a opencode -y
```

- Verify the skill is installed and load its relevant Shopify surface instructions before implementing Shopify functionality.
- The Shopify skill is conditional: do not install it when the project is using another backend or is deliberately a frontend-only prototype.
- Do not create a Shopify store, developer account, app, paid subscription, or API credential. These require the owner's account and authorization.
- If Shopify credentials are unavailable, implement a clearly identified local demo-data adapter and keep the production Storefront API adapter isolated and ready to configure. Never commit secrets.
- Treat Shopify checkout as the checkout authority when Shopify is the chosen platform. Do not simulate a successful payment or invent order confirmations.

### 2.7 Optional tools — install only when the project actually needs them

- Figma integration: only configure an official Figma MCP/workflow when the repository contains a Figma design link or the project already uses Figma. Do not request or store personal access tokens in source control.
- `ffmpeg`: optional for image/video conversion or Taste Skill workflows that explicitly require it. Do not install it pre-emptively when the existing image pipeline is sufficient.
- Image CDN/provider SDK: choose only after identifying the deployed platform and image source. Do not add a paid provider or create an account without authorization.

### 2.8 Installation safety and verification

- Prefer project-local installs and the existing package manager.
- Do not install unrelated skills, MCP servers, UI kits, icon packs, animation libraries, or dependencies “just in case”.
- Check the current package versions and official compatibility before adding dependencies.
- Avoid duplicate libraries that solve the same problem.
- Keep an accurate list of installed skills, MCP servers, packages, and any setup blockers in `TOOLING.md`.
- Do not modify global OpenCode configuration when project-scoped configuration is sufficient.
- Do not print, expose, commit, or log `.env` values, tokens, cookies, credentials, or private customer data.

## 3. Product and brand art direction

### 3.1 Design objective

Create a high-end digital fashion editorial combined with a usable luxury shopping experience. The website must feel designed for a real fashion label, not like a generic store template or SaaS dashboard.

Core attributes:

- Quiet luxury and editorial minimalism.
- Fashion-magazine art direction.
- Confident, restrained typography.
- Large, immersive photography.
- Deliberate negative space.
- Precise grids and alignment.
- Minimal chrome and unobtrusive controls.
- Calm, purposeful micro-interactions.
- High product-image quality and consistent crops.

The first impression must be image-led. Photography and composition carry the brand; UI decoration must not compete with them.

### 3.2 Colour and typography

Use a restrained palette based on the actual imagery and brand direction:

- Warm white, ivory, or soft neutral backgrounds.
- Near-black primary text.
- Muted charcoal secondary text.
- Subtle stone, taupe, or warm grey accents only where useful.

Use a refined editorial serif for selected headlines and a legible contemporary sans-serif for navigation, product metadata, forms, and controls. Limit the type system to a deliberate small set of families, weights, and sizes. Verify font licensing and load performance.

Do not default to:

- Purple/blue SaaS gradients.
- Glassmorphism.
- Heavy drop shadows.
- Thick borders around every section.
- Excessive rounded cards or pill buttons.
- Random decorative blobs, floating shapes, or emoji.
- Overly dense navigation or oversized labels everywhere.
- Template-like repeated cards for editorial content.

### 3.3 Full-width imagery and composition

The user's defining visual requirement is large imagery across the full browser width.

Implement:

- A prominent full-bleed campaign hero that reaches both viewport edges.
- Large full-width editorial image sections between selected content areas.
- Carefully art-directed image crops at desktop and mobile breakpoints.
- Product photography that is large enough to communicate fabric, silhouette, fit, and detail.
- A consistent image ratio within each product grid, while allowing intentional editorial compositions elsewhere.
- Edge-to-edge image sections where appropriate; do not wrap every image in a rounded card or narrow content container.
- Intentional alignment of content, navigation, and grid edges.

Do not make every section a giant image. Balance campaign imagery with product discovery, useful product information, and clear paths to purchase.

### 3.4 Photography and asset integrity

- Prefer supplied brand/product photography when available.
- Otherwise use high-quality photographs with a clear license for the intended use (for example, suitable Unsplash, Pexels, or Shopify Burst assets); record source and license/attribution requirements in `ASSET_CREDITS.md`.
- Do not download or reuse Self-Portrait product/campaign images, logos, copy, or other copyrighted brand assets.
- Do not hotlink unstable image URLs as the production asset strategy.
- Do not present AI-generated or stock images as actual product photos or evidence of real inventory.
- For a concept/demo, label illustrative products and imagery honestly in the data model or project documentation.
- Never use the same hero image repeatedly across multiple products to fill a grid.
- Use meaningful alt text for informative product photography and empty alt text for purely decorative images.

## 4. Information architecture and required pages

Build the pages required by the existing product scope. Unless the repository already defines another structure, include:

1. `/` — Homepage.
2. `/collections/new-arrivals` — Primary collection page.
3. `/collections/[slug]` — Other collections/categories.
4. `/products/[slug]` — Product detail page.
5. Search experience and search-results state.
6. Cart/bag drawer or page.
7. About the brand.
8. Contact/customer service.
9. Shipping and returns.
10. Privacy and terms pages, using legally reviewed copy or clearly marked placeholders; do not invent legal assurances.

### 4.1 Header and navigation

- Minimal, elegant brand wordmark.
- Clear collection navigation, including New Arrivals.
- Search entry point.
- Account entry point only when account capability exists or is intentionally scoped.
- Shopping bag with live item count.
- Mobile navigation with accessible open/close behavior.
- Sticky header only if it improves the actual composition and shopping flow; do not add it by default.

### 4.2 Homepage

- Full-width campaign hero with a carefully chosen desktop/mobile crop.
- Minimal, precise campaign copy and one clear call to action.
- Editorial collection features with large image panels and deliberate asymmetry.
- Selected new-arrival products.
- One or two additional campaign/editorial sections, each with a distinct purpose.
- Newsletter signup with validation and clear success/error states.
- Complete footer with customer-service and brand links.

Avoid a generic “hero + three identical cards + testimonials + pricing” SaaS structure.

### 4.3 New Arrivals collection

This is the most important shopping page and must be designed as a complete, polished collection experience.

- Collection title and concise editorial introduction.
- Optional category navigation.
- Spacious, image-led product grid.
- Three or four columns on wide desktop only when product imagery remains large enough; reduce columns when needed for image quality and breathing room.
- Two columns on mobile unless product usability demands otherwise.
- Product name, price, selected colour/variant information where relevant.
- Secondary product image on hover when a valid alternate image exists.
- Accessible filters for category, size, colour, price, and availability when those fields exist in the product data.
- Sorting for featured/recommended, newest, price ascending, and price descending when valid data exists.
- Clear active filter state, result count, reset action, loading state, and no-results state.
- On mobile, use a well-designed filter/sort drawer or sheet with keyboard and touch support.

Filtering and sorting must operate on actual product data, not merely change the visual label.

### 4.4 Product detail page

- Large editorial/product image gallery with front, back, close-up, and alternate views when available.
- Product title and accurate price/currency.
- Product description, materials, care, fit, and size information when supplied.
- Variant/colour selection when available.
- Size selector with clear selected, unavailable, and error states.
- Size guide when reliable data exists.
- Quantity control only where the commerce model permits it.
- Add-to-bag action with feedback and disabled/loading states.
- Shipping/returns information.
- Related products only when meaningful product relationships exist.

Do not invent fabric composition, country of manufacture, fit details, stock levels, shipping promises, or product sustainability claims.

### 4.5 Bag/cart and checkout

- Show product thumbnail, name, selected variant/size, quantity, unit price, and line total.
- Support quantity updates and item removal.
- Recalculate subtotal accurately.
- Show a proper empty-cart state.
- Show clear feedback for unavailable variants or cart failures.
- Keep checkout prominent but visually consistent.
- Never display a fake “payment successful” state.
- When the app is in demo mode, clearly label the checkout path as a non-payment demo.
- For production commerce, hand off to the selected commerce provider's supported checkout; never store card data in this frontend.

### 4.6 Search

- Search by real product fields where available.
- Provide useful empty, loading, results, and no-results states.
- Make keyboard use and clear/reset actions accessible.

## 5. Technical architecture and commerce integration

### 5.1 Architecture decision

Retain the existing framework and package manager whenever viable. Inspect the current repository and its deployment target before selecting dependencies.

For a new repository with no established stack:

- Use a TypeScript-first React framework appropriate to the deployment target.
- Prefer Next.js App Router for a custom frontend when no commerce platform has already been selected.
- Prefer Shopify Hydrogen/React Router only when Shopify is the selected commerce platform and the project has a clear path to a Shopify store and Storefront API credentials.
- Do not install both Next.js and Hydrogen or migrate between frameworks without a written architecture decision.
- Keep catalog, pricing, availability, cart, and checkout access behind typed service/adaptor boundaries so a demo data source can later be replaced with a real commerce API.

If the project is only a portfolio/demo or no commerce account and credentials are available, build a complete interactive demonstration using clearly labeled sample data. Do not misrepresent it as production commerce.

### 5.2 Data model

Define typed product structures for at least:

- Product ID and slug.
- Product name and description.
- Price and currency.
- Product images with meaningful alt text and responsive variants.
- Available colours/variants.
- Sizes and availability where supplied.
- Collection/category membership.
- Optional product metadata that is genuinely provided.

Keep sample catalogue data in a dedicated data layer. Do not spread hardcoded products or prices through UI components. Clearly label seeded/demo content.

### 5.3 Reusable components

Build and reuse components for:

- Site header and navigation.
- Mobile navigation drawer.
- Full-bleed hero.
- Editorial image/text section.
- Collection feature panels.
- Product card and product grid.
- Collection toolbar, filters, and sort controls.
- Product gallery.
- Variant and size selector.
- Add-to-bag controls.
- Cart drawer/cart page.
- Search UI.
- Newsletter form.
- Footer.
- Loading, error, empty, and unavailable states.

Do not over-abstract. Components should represent real reusable interface patterns, not arbitrary fragments.

### 5.4 State, forms, and API behavior

- Use the state/data-management patterns already established in the repository.
- Keep cart state consistent across pages and navigation.
- For a demo, persist cart state safely in local storage or an existing state layer; handle malformed/old stored state defensively.
- For production, let the commerce provider remain the authority for pricing, availability, cart, customer, order, and checkout state.
- Validate forms and provide clear inline error/success feedback.
- Handle loading, empty, error, and retry states rather than leaving controls inert.
- Do not silently swallow API failures.

### 5.5 Security and privacy

- Never expose private API keys, access tokens, or secrets in client-side code.
- Never commit `.env`, `.env.local`, credentials, cookies, or private customer data.
- Provide `.env.example` with names and safe placeholders only.
- Validate and sanitize user input on the server boundary where applicable.
- Do not collect customer data beyond what the feature requires.
- Do not add analytics, tracking, advertising pixels, or newsletter providers without an existing approved integration or explicit project authorization.

## 6. Responsive design requirements

Design responsive compositions deliberately; do not simply shrink desktop elements.

Test at minimum:

- 1440 × 900 desktop.
- 1280 × 800 laptop.
- 1024 × 768 tablet landscape.
- 768 × 1024 tablet portrait.
- 390 × 844 mobile.
- 375 × 812 mobile.

Check:

- Full-width hero crop and subject positioning.
- Mobile-specific image crop/art direction.
- Header and menu behavior.
- Product grid count and image scale.
- Product gallery and variant selection.
- Filter/sort drawer usability.
- Cart drawer/page behavior.
- Typography line wrapping.
- No unintended horizontal overflow.
- Touch target sizes and visible focus states.

Use responsive image sources/crops so mobile does not download unnecessarily large desktop assets.

## 7. Motion and interaction

Motion must be restrained, intentional, and subordinate to the photography.

Allowed patterns where they improve the experience:

- Subtle hero image/text entrance.
- Quiet image reveal.
- Gentle product-image crossfade or alternate-image transition.
- Refined navigation and cart-drawer transitions.
- Subtle hover/focus feedback.
- Small, purposeful page transitions.

Avoid:

- Excessive scroll hijacking or parallax.
- Heavy WebGL or shaders for a fashion store.
- Long entrance animations that delay content or shopping.
- Infinite attention-grabbing motion.
- Animations on every element.
- Motion that causes layout shifts.

Respect `prefers-reduced-motion`. All interactive functionality must remain usable without animation and with keyboard navigation.

## 8. Image, loading, and performance standards

- Use responsive image delivery and appropriate `srcset`/`sizes` or the framework's image component.
- Prefer AVIF/WebP where supported and appropriate.
- Use correct image dimensions/aspect ratios to avoid cumulative layout shift.
- Prioritize the main above-the-fold hero image; lazy-load below-the-fold editorial and product images.
- Do not lazy-load the LCP hero image.
- Do not load full-resolution campaign files for small thumbnails.
- Avoid massive background videos unless the brief and performance budget justify them.
- Avoid autoplay audio.
- Use local optimized fonts or a reliable font-loading strategy; avoid unnecessary font weights.
- Check production build output and real-browser loading behavior.
- Measure Core Web Vitals where tooling/environment allows: LCP, CLS, and INP.
- Do not add performance claims without measurements.

## 9. Accessibility, semantics, and SEO

Target WCAG 2.2 AA as the project accessibility objective.

Implement:

- Semantic HTML landmarks and logical heading order.
- Keyboard-accessible navigation, filters, dialogs, size selectors, and cart controls.
- Visible focus indicators.
- Accessible names and labels for icon-only controls.
- Correct dialog focus management and Escape behavior.
- Sufficient contrast for text and controls.
- Accessible validation and status announcements.
- Informative alt text for product imagery.
- Reduced-motion support.
- Descriptive titles, descriptions, canonical URLs, and social metadata.
- Product structured data only when fields are accurate and available.
- Sitemap and robots directives appropriate to deployment.

Do not fabricate ratings, reviews, brand awards, scarcity claims, stock urgency, customer testimonials, or SEO metadata claims.

## 10. Required implementation workflow

Work in the following phases. Complete and verify each phase before expanding the scope. Do not build every page in one unreviewed code-generation pass.

### Phase 1 — Inspect, research, and plan

- Complete repository reconnaissance.
- Install and load Taste Skill.
- Install Vercel Web Design Guidelines and configure Playwright/Context7 as described above.
- Inspect the reference website for general patterns: navigation hierarchy, collection browsing, product metadata, image treatment, filtering, sorting, and shopping flow. Do not copy protected content/assets or reproduce the site's exact expression.
- Review current official docs for any selected framework, image library, commerce API, and animation library using Context7 and/or official documentation.
- Decide the brand's original visual direction.
- Define the page map, component inventory, data model, and technical architecture.
- Record assumptions, dependencies, risks, and integration status.

Deliver/update:
- `PROJECT_PLAN.md`
- `DESIGN_DIRECTION.md`
- `SITE_STRUCTURE.md`
- `COMPONENT_PLAN.md`
- `TOOLING.md`

Do not begin full feature implementation until these planning documents exist.

### Phase 2 — Design foundation and first visual prototype

- Establish design tokens: palette, type scale, spacing, grid, breakpoints, image ratios, and motion.
- Identify/prepare actual licensed campaign and product imagery.
- Implement the global header/navigation and footer foundations.
- Build the homepage hero and editorial sections.
- Build the New Arrivals collection layout and product cards.
- Use Taste Skill's workflow and checker.
- Run the site in a real browser, inspect desktop and mobile screenshots, and refine the visual direction before expanding.

The homepage and New Arrivals page are the visual acceptance gates. They must establish the image treatment, typography, spacing, product-grid behavior, and navigation system for the rest of the site.

### Phase 3 — Storefront pages and shopping interactions

Implement the product detail, search, collection filters/sort, variants/sizes, cart, newsletter, and supporting pages using the agreed reusable components and typed data layer.

All visible interactive controls must work. Do not leave placeholder links, dead buttons, fake filters, or non-functional form elements.

### Phase 4 — Commerce integration or demo adapter

- Connect the existing commerce backend if one is configured.
- If Shopify is selected, load the Shopify skill and use official Shopify documentation/API patterns.
- Keep Storefront API access and secret-bearing operations on the correct server boundary.
- Use the provider's supported checkout handoff.
- If no real commerce credentials are available, implement the clearly identified demo mode and document exactly which production features remain unconfigured.

### Phase 5 — Responsive and visual refinement

- Test each route at all required viewport sizes.
- Verify full-width image crops and mobile image sources.
- Refine type, spacing, grids, controls, and empty/loading/error states.
- Use Taste Skill's checker and finish gate.
- Capture screenshots for the homepage, collection, product, mobile menu, and cart.
- Remove generic template patterns, repeated imagery, and unnecessary decoration.

### Phase 6 — Functional, accessibility, and quality assurance

Use Playwright in a real browser to test at minimum:

1. Homepage loads without console errors.
2. Navigation links work.
3. New Arrivals collection loads.
4. Product cards navigate to the correct product.
5. Search returns matching data and has a no-results state.
6. Filters and sorting modify the visible product list.
7. Size/variant selection works and unavailable variants cannot be added.
8. Add-to-bag updates the cart and item count.
9. Cart quantity changes and removal work.
10. Subtotal is calculated correctly.
11. Empty-cart state works.
12. Newsletter form validates and reports actual result state.
13. Mobile menu opens, closes, and supports keyboard use.
14. Checkout behavior matches the actual configured integration or clearly labeled demo mode.
15. No unintended horizontal overflow at required mobile widths.
16. Reduced-motion mode remains usable.
17. Keyboard focus is visible and dialogs manage focus correctly.

Also run the existing lint, typecheck, unit, integration, and production build scripts. Use the exact scripts detected in the repository; do not invent script names. Fix regressions introduced by the work.

Load and apply the Vercel Web Design Guidelines skill to the relevant UI code. Fetch the latest rules as directed by that skill. Report findings and fix applicable issues.

### Phase 7 — Final handover

Deliver:

- Working responsive storefront.
- Homepage and New Arrivals collection.
- Product details, search, filtering, sorting, and cart.
- Real commerce connection or clearly identified demo mode.
- Reusable components and documented design tokens.
- `README.md` with setup, development, build, and test instructions.
- `.env.example` containing placeholder variable names only.
- `ASSET_CREDITS.md` documenting external image/font assets and required credits.
- `TOOLING.md` documenting installed skills, MCP servers, and any blockers.
- Playwright test files and actual test results.
- Screenshots of desktop and mobile key pages.
- A concise list of incomplete production requirements, if any.

Do not report a feature as complete unless it has been implemented and verified. Distinguish visual prototype behavior from production commerce behavior.

## 11. Definition of done

The project is complete only when all applicable conditions below are met:

- Original, coherent premium fashion art direction.
- Full-width editorial imagery is a defining part of the experience.
- Homepage and New Arrivals page have passed Taste Skill's browser checks/finish gate.
- Product imagery, typography, spacing, and layout are consistent.
- Responsive behavior is verified at desktop, tablet, and mobile widths.
- All visible controls have meaningful behavior.
- Product, variant, filter, sort, search, and cart data are coherent.
- No known critical console errors or broken routes remain.
- Existing project lint/typecheck/test/build commands pass, or failures are documented as pre-existing/external.
- Playwright browser checks have been executed and results recorded.
- Accessibility fundamentals and reduced-motion behavior are verified.
- Assets are licensed/authorized and credits are recorded.
- Secrets are not present in the repository.
- Demo limitations and real commerce configuration are accurately documented.

## 12. Source documentation

Use the current official documentation and the installed skill files as the source of truth. Re-check these sources when commands, APIs, or compatibility may have changed:

- OpenCode skills: https://opencode.ai/docs/skills
- OpenCode MCP servers: https://opencode.ai/docs/mcp-servers
- Taste Skill installation and workflow: https://www.tasteskill.dev/docs
- Taste Skill repository: https://github.com/Leonxlnx/taste-skill
- Skills CLI: https://github.com/vercel-labs/skills
- Vercel Agent Skills: https://github.com/vercel-labs/agent-skills
- Context7 for OpenCode: https://context7.com/docs/clients/opencode
- Playwright MCP: https://github.com/microsoft/playwright-mcp
- Shopify AI Toolkit: https://shopify.dev/docs/api/ai-toolkit

When official documentation conflicts with a remembered command or API, follow the current official documentation and update `TOOLING.md` with the verified approach.
