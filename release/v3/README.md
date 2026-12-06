# Fixly 247 — Website Recreation

This project recreates the website at https://fixly247.site/ for its owner using the website's publicly served front-end components, stylesheet, and images captured on 6 December 2026.

## Included pages and behavior

- Home, About Us, Services, Why Choose Us, Careers, and Contact Us.
- Original responsive layouts, typography, branding, and images.
- Original content and brand, enhanced with glass surfaces, a floating frosted navigation bar, and scroll-linked decorative movement. Text remains visible without scroll reveals. The client logo marquee, animated phone conversation, and pause/play control remain.
- Seven service descriptions on the Services page, a concise homepage introduction, mobile navigation, role-specific careers application popups, and existing validation.
- Existing telephone, email, WhatsApp, and social links.

## Implementation

`dist/` is a complete static deployment. The existing React and TanStack components are retained. The main entry has three narrowly scoped startup adaptations: load the current route in the client, restore the bundled React DOM client-root export, and render with `createRoot` instead of depending on the original server's hydration payload. Original source module names are retained to preserve imports. No package installation or build is required to serve `dist/`.

This is a portable copy of the published front end. It is not an export of the original Lovable editor project or its uncompiled TypeScript sources.

The hosting manifest is `.openai/hosting.json`. Direct entrypoints are included for all six pages and the legacy `/experience` route. The original Google Fonts stylesheet remains an external font dependency.

## Existing form services

The contact form retains its original Formspree destination. The careers form retains its existing Supabase resume-storage and application-table integration and public browser key. No server credentials were introduced. These are the owner's existing services, so valid submissions would use those services and their configured limits and policies.

## Verification

Verified in a browser: homepage rendering against the original, all six page routes, a direct deep-route reload, chat pause/play, service-panel changes, contact-form validation, job selection, careers-form validation, and returning to positions. A 390-pixel mobile frame and 768-pixel tablet frame were used to inspect responsive rendering and mobile-menu navigation. Desktop font family and headline size matched the original. Loaded image checks found no broken images. All local script dependencies were present and JavaScript syntax checks passed.

No test enquiries, application records, or resume uploads were sent. Delivery through Formspree and Supabase from the new origin remains unverified end to end. No production domain or original hosting configuration was changed.


## Original-site refinements — 7 December 2026

The original site remains the base. These changes implement the owner’s requested refinements rather than the separate redesign:

- Selecting a careers role, its card, or Apply Now opens the original application form in a native modal dialog with the selected role prefilled. The jobs remain behind the dialog.
- The homepage service selector is now eight concise glass cards, without decorative numbering. Each opens the original full service information, included tasks, benefits and a relevant enquiry button.
- The enquiry button opens Contact with that service preselected. All eight service names are represented in the quote form.
- Glass styling follows the original navy and teal palette: translucent navigation, bright edge highlights, soft depth, frosted cards and modal backdrops. Original logos retain their transparent backgrounds.
- Scroll-linked motion shifts the background glow, decorative rings and phone illustration; a subtle header progress line responds to page position. Scrolling stays native and content is immediately visible. Reduced-motion preferences stop the decorative movement.
- Modal close buttons, backdrop dismissal, Escape, native keyboard focus containment and focus return are supported. Popup content scrolls within the viewport on mobile.

The three enhancement stylesheets are linked in both static entrypoints and the React-generated document head. The scroll enhancement module is loaded by the existing entry module. Shared Reveal exports retain their interfaces but render visible content wrappers.

Verification for this update: all eight service popups matched their service information; all three job popups matched the prefilled role; required-field application validation, quote service preselection, dialog close/Escape behavior, desktop layout, 390px mobile and 768px tablet layouts were checked in a browser. No real enquiries, CV uploads or applications were submitted. Existing external delivery remains unverified end to end.


## Human-led support update — 7 December 2026

The approved update keeps the original navy/teal glass styling, imagery, phone conversation, contact channels, and careers workflow. Publication continues on the existing owner-private first-site project; the separate studio redesign and the original production domain are outside this deployment.

- Hero copy now explains human-led support assisted by AI; both hero sales buttons are removed.
- The five original client logos sit immediately after the hero in a compact, static row.
- What we offer contains the core service message and one Explore all services link; detailed services remain on the Services page.
- Real Estate Support is removed as a service category. Related calls, inquiries, follow-ups, and scheduling are covered by the general services. E-commerce Support replaces E-commerce & Shopify Support. Outsourcing replaces Lead Generation & Cold Calling. The main Customer Support Outsourcing offering and the four requested channel/scheduling services are retained. Contact choices match the seven services. Existing careers job titles are preserved.
- Shared header pricing buttons and the footer pricing pitch are removed. About and Why Choose Us have no sales blocks or floating WhatsApp CTA. Services has one quotation CTA near the end; Home has one contact CTA near the end. Informational navigation and contact details remain.
- How it works uses five native CSS sticky cards that overlap during scrolling. Compact screens use smaller offsets. Reduced-motion and short-height viewports use ordinary document flow.
- Decorative movement updates once per scroll frame and only for visible desktop surfaces. Mobile parallax and pointer-driven gradient repainting are removed. The sample phone conversation pauses while out of view or while the browser tab is hidden. No animation library, video, or dependency was added.
- Release-specific asset URLs prevent older cached JavaScript or styles from being mixed with this deployment.

### Verification for this update

All JavaScript syntax and local script/stylesheet references passed. Browser checks covered Home, Services, About, Why Choose Us, Contact, and Careers navigation; About/Why sales-button removal; the seven service names and contact choices; selection of Outsourcing and E-commerce Support; and actual overlapping sticky positions while scrolling on desktop and mobile. Responsive checks at 390px and 768px frame widths found no horizontal overflow on Home; the 390px Services page and mobile menu also passed. The temporary responsive QA page was removed before packaging.

No real contact inquiry, job application, or resume was submitted. External form delivery remains outside this verification. Reduced-motion/short-height fallback rules were reviewed in code; no field performance or Lighthouse score is claimed. Total uncompressed JavaScript decreased from 818,447 to 812,787 bytes before final documentation packaging; no new dependency was introduced.
