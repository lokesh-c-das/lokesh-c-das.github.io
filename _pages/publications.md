---
layout: page
permalink: /publications/
title: Publications
description: Peer-reviewed research, conference papers, and manuscripts under review.
nav: true
nav_order: 3
---

For the complete and most up-to-date list, visit my [Google Scholar profile](https://scholar.google.com/citations?user=72vb6msAAAAJ&hl=en). Manuscripts under review are labeled with their current status as reported on my academic website.

<div class="publication-toolbar">
  {% include bib_search.liquid %}
  <div class="publication-sort" role="group" aria-label="Sort publications by year" hidden>
    <span class="publication-sort-label" aria-hidden="true">Sort by year</span>
    <div class="publication-sort-buttons">
      <button type="button" data-publication-order="newest" aria-pressed="true" aria-controls="publication-results">Newest</button>
      <button type="button" data-publication-order="oldest" aria-pressed="false" aria-controls="publication-results">Oldest</button>
    </div>
  </div>
</div>

<div class="publications" id="publication-results">

{% bibliography %}

</div>

<script defer src="{{ '/assets/js/abstract-toggle.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/publication-sort.js' | relative_url }}"></script>

<noscript><style>.publication-abstract-panel[hidden] { display: block !important; } .publication-abstract-toggle { display: none !important; }</style></noscript>
