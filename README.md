Will Chen — Vinyl Experience 9.4

Based on version 9.3. Side A and Side B use identical layout and turntable placement, with comprehensive modern/retro typography. Homepage sleeve is charcoal grey. All portfolio assets and links retained.


Version 9.8: fixed-size Side A/B track cards; comprehensive side-specific colors and typography for destination sections.

9.9: Unified side-specific background, navigation, typography, and responsive footer across Side A/B and their destination pages.

Version 10.0: restored showcase initialization by guarding missing legacy controls, unified destination section dividers and release card surfaces, and standardized adaptive footer. Spotify covers require access to Spotify oEmbed; locally bundled project photos are available offline.


Version 10.1: Corrected the footer placement for all four destination sections by removing the inherited automatic bottom margin from the shared `.wrap` class. Short pages place the footer at the viewport bottom; long pages place it after the content.

Version 10.2: unified footer positioning and viewport-height flex layout across all views.

### Version 10.3
The homepage no longer reserves a full viewport height *in addition to* the
header and footer. The album stage is sized from the remaining viewport space,
using the same document-flow header/main/footer structure as the other pages.

Version 10.5: Side A is one scrollable page containing Research and Creative Coding. Side B is one scrollable page containing Selected Releases and Selected Projects. Each side-selection card scrolls to its section. Navigation resets view state before switching sides.

### Version 11.2 — consistent record labels
The homepage pull-out records and Side A/B turntable records now use one shared
vinyl-groove and center-label color system. Side A uses silver blue-gray;
Side B uses warm muted bronze. Homepage labels retain their descriptive text.
The miniature A/B records in the top menu also use these matching label colors.
