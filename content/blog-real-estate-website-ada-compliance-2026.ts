export const HTML = `<section class="page-hero" style="padding-bottom:48px;"><div class="grid-overlay"></div><div class="container page-hero-inner"><div class="breadcrumb"><a href="/" data-route="home">Home</a><span>/</span><a href="/blog" data-route="blog">Blog</a><span>/</span><span>Website ADA Compliance</span></div><span class="kicker">Website Development &amp; Compliance</span><h1 class="page-title"><span class="reveal-line"><span>Is Your Real Estate Website ADA Compliant? What the 2026 Lawsuit Data Actually Shows</span></span></h1><div class="article-meta"><span class="blog-date">Dec 2026 · 11 min read</span></div></div></section><section class="bg-alt"><div class="container"><div class="article-body"><p class="article-lead"><b>8,667 ADA Title III website lawsuits were filed in federal court in 2025, and real estate isn&rsquo;t the industry getting hit hardest &mdash; e-commerce is, at nearly 70% of cases.</b> That honest fact is exactly why so many brokerages get caught off guard: it feels like someone else&rsquo;s problem right up until a demand letter names your IDX site specifically. Here&rsquo;s what the actual 2026 numbers say, where a real estate website&rsquo;s own features create risk nobody else has, and what it really costs to fix &mdash; with no overlay-widget shortcuts.</p>

<p>This isn&rsquo;t a scare piece. It&rsquo;s the data, the real remediation price ranges, and the specific places on an IDX-powered site where accessibility actually breaks.</p>

<h2 id="the-data">What the 2026 lawsuit data actually shows</h2>

<p>Per Seyfarth Shaw&rsquo;s annual ADA Title III tracking, <b>8,667 website accessibility lawsuits were filed in or removed to federal court in 2025</b> &mdash; down slightly (2%) from 8,800 in 2024, but still roughly three times the 2013 total. California led with 3,252 filings, followed by Florida (1,823), New York (1,471), and Illinois (659, up sharply from the prior year as plaintiffs shifted there from federal court). Seyfarth&rsquo;s outlook for 2026: little change in federal volume, with more cases migrating to state court instead.</p>

<p>UsableNet&rsquo;s parallel count, which adds state-court filings, puts the broader 2025 total above <b>5,000 digital accessibility lawsuits</b>, with <b>45% of federal filings against repeat defendants</b> &mdash; companies that had already faced one of these claims before. By industry, e-commerce accounted for nearly 70% of all filings and food service another 21%. Real estate agencies and properties, along with banking, insurance, and several other sectors, each made up <b>less than 1%</b> of the total.</p>

<p>So the honest read: a real estate brokerage is statistically one of the least-targeted business types. But &ldquo;least-targeted&rdquo; is not the same as &ldquo;untargeted,&rdquo; and smaller businesses &mdash; the kind most brokerages are &mdash; have been a growing share of who actually gets sued, precisely because they&rsquo;re assumed to have weaker defenses and are more likely to settle quickly. Demand letters naming real estate websites aren&rsquo;t new; the National Association of Realtors has warned members about them for years, and the underlying legal exposure &mdash; that anyone can file without prior notice, and without ever being a genuine customer &mdash; hasn&rsquo;t changed.</p>

<h2 id="why-idx-is-different">Why an IDX-powered site has its own risk points</h2>

<p>A real estate website isn&rsquo;t a static brochure, and that&rsquo;s exactly where accessibility problems tend to hide. The features that make a site useful to buyers are the same ones that most often fail an audit:</p>

<ul>
<li><b>IDX search and map widgets.</b> Third-party map and search embeds are frequently keyboard-inaccessible &mdash; a screen-reader or keyboard-only user can&rsquo;t filter by price, pan the map, or open a listing without a mouse.</li>
<li><b>Photo-heavy listing pages.</b> Dozens of listing images with no alt text turn a property page into a wall of silence for a screen-reader user, and virtual tour embeds are rarely built with accessibility in mind at all.</li>
<li><b>PDF disclosures and forms.</b> Scanned seller disclosures, inspection reports, and HOA documents are often unscanned images with no text layer &mdash; unreadable to assistive technology no matter how accessible the rest of the site is.</li>
<li><b>Lead-capture and showing-request forms.</b> Missing labels, poor error messaging, and low-contrast required-field markers are some of the most commonly cited violations in actual demand letters, because they sit directly in the conversion path.</li>
<li><b>Low-contrast, image-overlaid text.</b> Hero sections with text laid over property photos routinely fail WCAG contrast ratios, especially on mobile where the overlay gradient is thinner.</li>
</ul>

<p>None of this is specific to real estate &mdash; but a brokerage site touches nearly all of it at once, in a way a simple marketing site doesn&rsquo;t.</p>

<h2 id="widget-trap">The overlay-widget trap</h2>

<p>The fastest fix a vendor will pitch is an accessibility overlay widget &mdash; a line of JavaScript that promises instant compliance. <b>It doesn&rsquo;t work, and it increasingly backfires.</b> UsableNet&rsquo;s 2025 data found a rising number of lawsuits that explicitly call out the presence of an overlay widget while alleging the underlying code-level barriers were never actually fixed &mdash; in some cases because the widget itself interferes with a screen reader. Courts and plaintiffs&rsquo; firms both now expect substantive remediation, not a bolt-on script. A widget can be part of a broader toolkit, but it cannot be the whole compliance plan, and pitching it as one is close to a liability on its own.</p>

<h2 id="what-it-costs">What real remediation actually costs</h2>

<p>Real 2026 pricing scales with site size and how much of it is dynamic, based on rates reported across accessibility remediation vendors and agencies:</p>

<ul>
<li><b>Small brochure-style site (under 20 pages):</b> roughly $2,000&ndash;$8,000 as a one-time remediation project.</li>
<li><b>Mid-size marketing site (20&ndash;100 pages):</b> roughly $5,000&ndash;$15,000, which is where most standalone agent and small-team brokerage sites fall.</li>
<li><b>IDX-powered site with search, dynamic listings, and forms:</b> $15,000&ndash;$50,000+, closer to the range vendors quote for e-commerce sites and web apps &mdash; the comparison that actually fits once IDX search, maps, and lead forms are in the mix.</li>
<li><b>Ongoing monitoring and maintenance:</b> agency retainers commonly run $300&ndash;$1,800 a month depending on tier, with dedicated accessibility consulting around $800 a month for roughly 20 hours of work.</li>
</ul>

<p>For context on what happens if you skip remediation and get sued anyway: most web accessibility settlements land between $5,000 and $20,000 before legal defense costs, which can add another $10,000 or more even on a case that settles quickly. One documented case saw a $74,999 opening demand settle for $2,000 &mdash; after roughly $10,000 in defense costs along the way. Remediation is consistently the cheaper path, and it&rsquo;s the only one that actually reduces the next lawsuit&rsquo;s odds rather than just closing this one.</p>

<h2 id="wcag-22">What WCAG 2.2 AA actually asks for</h2>

<p>WCAG 2.2 AA is the standard most settlement agreements and demand letters now reference, building on 2.1 with a handful of criteria that matter specifically for a listing-heavy site: visible focus indicators that aren&rsquo;t hidden behind sticky headers or cookie banners, larger tap targets for mobile filter buttons and map controls, no interactions that require a dragging gesture without a simpler alternative (a map pin you can only move by dragging needs a keyboard or tap alternative), and no re-entering information a user already provided earlier in the same showing-request or contact flow. None of these require rebuilding the site &mdash; they&rsquo;re targeted fixes to existing components, which is exactly why a real audit catches them and a generic overlay script does not.</p>

<h2 id="practical-steps">A practical starting checklist</h2>

<ul>
<li><b>Run a free automated scan first</b> (WAVE or axe DevTools) to catch the obvious violations &mdash; missing alt text, unlabeled form fields, contrast failures &mdash; before paying for a full audit.</li>
<li><b>Get a real manual audit</b> for anything beyond a brochure site. Automated tools catch roughly a third of WCAG issues at best; keyboard navigation and screen-reader testing catch the rest.</li>
<li><b>Fix the IDX and map embed first.</b> It&rsquo;s usually the single biggest barrier and the one most likely to be named specifically in a demand letter.</li>
<li><b>Re-export disclosure PDFs with a real text layer</b> instead of scanned images, or provide an accessible HTML alternative alongside them.</li>
<li><b>Post a clear accessibility statement</b> with a direct contact method for anyone who hits a barrier &mdash; it won&rsquo;t stop a lawsuit on its own, but it documents a good-faith effort and gives a real alternative before someone escalates to a law firm.</li>
<li><b>Keep dated records</b> of every scan, fix, and audit. If a demand letter does arrive, a documented remediation trail is the strongest evidence that the claim is opportunistic rather than warranted.</li>
</ul>

<h2 id="faq">Frequently asked questions</h2>

<h3>Does the ADA actually apply to real estate websites?</h3>
<p>It&rsquo;s legally unsettled at the federal level &mdash; the ADA itself never mentions websites, and courts are split on when a business site counts as a &ldquo;place of public accommodation.&rdquo; In practice, that ambiguity hasn&rsquo;t stopped thousands of lawsuits and demand letters from being filed every year, real estate brokerages included, so treating it as settled risk is the safer assumption regardless of the legal theory.</p>

<h3>Is real estate actually a target for these lawsuits?</h3>
<p>Less than other industries &mdash; real estate agencies and properties made up under 1% of 2025 digital accessibility filings, versus nearly 70% for e-commerce. But smaller businesses with weaker defenses have become a growing share of who actually gets sued and settles, and a brokerage site touches almost every high-risk feature (IDX search, photo galleries, PDF disclosures, lead forms) at once.</p>

<h3>Will an accessibility overlay widget protect my site?</h3>
<p>No. A rising number of 2025 lawsuits specifically named sites that already had an overlay widget installed, alleging the underlying code-level barriers were never fixed. Courts and plaintiffs&rsquo; firms now expect real remediation, not a bolt-on script.</p>

<h3>What does it cost to fix a real estate website's accessibility?</h3>
<p>Realistic 2026 ranges run from $2,000&ndash;$8,000 for a small brochure site, $5,000&ndash;$15,000 for a standard marketing site, and $15,000&ndash;$50,000+ for a full IDX-powered site with dynamic search and forms &mdash; plus ongoing monitoring, commonly $300&ndash;$1,800 a month depending on the level of support.</p>

<h3>What happens if I get a demand letter?</h3>
<p>Most of these claims settle, typically in the $5,000&ndash;$20,000 range before legal defense costs, which can add meaningfully more even on a quick settlement. Getting a real audit and starting remediation immediately &mdash; rather than ignoring it or relying on an overlay &mdash; is consistently the cheaper and faster path, and it reduces the odds of a repeat claim.</p>

<h3>What WCAG standard should I be building to?</h3>
<p>WCAG 2.2 AA is the standard referenced in most current settlement agreements and demand letters. It adds a handful of practical requirements over 2.1 &mdash; visible focus indicators, larger tap targets, alternatives to drag-only interactions, and not forcing users to re-enter information &mdash; that matter specifically for listing search and lead forms.</p>

<h3>Can this be fixed during a planned redesign instead of as its own project?</h3>
<p>Yes, and it&rsquo;s usually the more efficient path &mdash; accessibility is far cheaper to build in from the start than to retrofit afterward. If a redesign is already on your roadmap, folding a real audit into the build plan avoids paying for the fix twice.</p>

<h2 id="working-with-us">Building this with Design World Studio</h2>

<p>We build real estate websites with accessibility handled at the architecture level &mdash; IDX search, listing pages, and lead forms built to WCAG 2.2 AA from the start, not patched on with a script afterward. If you&rsquo;re not sure where your current site stands, a straightforward first step is running it through a free automated scanner and seeing what comes back; we&rsquo;re happy to walk through the results and tell you honestly whether it&rsquo;s a quick fix or a larger remediation project.</p>

</div><div class="related-row reveal" style="margin-top:56px;"><a href="/blog-realtor-website-redesign-2026" class="related-pill" data-route="blog-realtor-website-redesign-2026" data-cursor>Before You Redesign Your Website &rarr;</a><a href="/blog-real-estate-website-platform-comparison-2026" class="related-pill" data-route="blog-real-estate-website-platform-comparison-2026" data-cursor>Compare Website Platforms &rarr;</a><a href="/website-development" class="related-pill" data-route="website-development" data-cursor>Website Development &rarr;</a><a href="/blog-real-estate-website-development-2026" class="related-pill" data-route="blog-real-estate-website-development-2026" data-cursor>The Full Website Guide &rarr;</a><a href="/blog" class="related-pill" data-route="blog" data-cursor>Back to Blog &rarr;</a></div></div></section><section class="final-cta submit-cta bg-alt"><div class="container"><div class="submit-cta-shell"><div class="submit-cta-grid"><div class="submit-cta-left reveal"><a class="submit-cta-mail" href="mailto:hello@designworldstudio.com" data-cursor><span class="submit-cta-mail-ico">&#9993;</span>hello@designworldstudio.com</a><span class="kicker">Let's Build</span><h2>Not sure where your site actually stands?</h2><p>Send us the URL and we'll give you an honest read on whether it's a quick fix or a larger remediation project.</p><div class="submit-cta-socials"><a href="#" aria-label="X (Twitter)" data-cursor><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-6.9l-5.4-6.6L4.8 22H1.6l8.1-9.3L1 2h7l4.9 6.1L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z"/></svg></a><a href="https://www.instagram.com/designworldstudi0" target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-cursor><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a><a href="https://web.facebook.com/profile.php?id=61556130037043" target="_blank" rel="noopener noreferrer" aria-label="Facebook" data-cursor><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z"/></svg></a><a href="#" aria-label="LinkedIn" data-cursor><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88ZM5.1 8.5h3.68V21H5.1V8.5Zm6.36 0h3.53v1.7h.05c.49-.93 1.7-1.92 3.5-1.92 3.75 0 4.44 2.47 4.44 5.68V21h-3.68v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-3.68V8.5Z"/></svg></a></div></div><div class="submit-cta-right reveal"><h3>Which of our services can support you?</h3><p class="submit-cta-sublabel">I'm looking for:</p><div class="submit-pill-group"><button type="button" class="submit-pill active" data-service="Web Development">Web</button><button type="button" class="submit-pill" data-service="App Development">App</button><button type="button" class="submit-pill" data-service="AI Automation">AI</button><button type="button" class="submit-pill" data-service="Software Development">Software</button></div><div class="submit-cta-fields"><input type="text" class="submit-input" placeholder="Full Name" data-field="name"><input type="email" class="submit-input" placeholder="Email Address" data-field="email"><input type="text" class="submit-input" placeholder="Tell us briefly what you need" data-field="brief"></div><button type="button" class="btn btn-primary submit-cta-btn" data-cursor><span>Start a Project &rarr;</span></button><p class="submit-cta-note">We usually reply within one business day.</p></div></div></div></div></section>`;
