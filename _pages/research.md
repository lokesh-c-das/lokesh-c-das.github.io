---
layout: page
title: Research
permalink: /research/
description: Machine learning for safer, more efficient mobility and intelligent systems.
nav: true
nav_order: 2
---

My research investigates how data-driven decision-making, cooperative communication, and perception can improve autonomous systems in complex real-world environments.

<div class="research-grid">
  {% for area in site.data.research %}
  <section class="research-card">
    <img src="{{ area.image | prepend: '/assets/img/publication_preview/' | relative_url }}" alt="{{ area.image_alt | escape }}" loading="lazy">
    <div>
      <h2>{{ area.title | escape }}</h2>
      <p>{{ area.summary | escape }}</p>
      <ul class="research-publications" aria-label="Selected publications in {{ area.title | escape }}">
        {% for paper in area.publications %}
        <li>
          <a class="research-paper-link" href="{{ '/publications/' | relative_url }}#{{ paper.search | uri_escape }}">{{ paper.name | escape }}</a>
          {% if paper.status %}
            <span class="research-paper-status research-paper-status--{{ paper.status_type }}">{{ paper.status | escape }}</span>
          {% endif %}
          <div class="research-paper-venue">
            {{ paper.venue | escape }} · {{ paper.year }}{% if paper.status_type == 'review' %} manuscript{% endif %}
          </div>
        </li>
        {% endfor %}
      </ul>
    </div>
  </section>
  {% endfor %}
</div>

## Additional interests

Intelligent transportation systems, deep learning, computer vision, speech emotion recognition, cybersecurity, and applications of AI in healthcare and agriculture.

## Research support

- **Regional Institute on Aging (RIA)** — proposal funded, June 2026.
- **Kansas NSF EPSCoR** — proposal funded, December 2025 (Co-PI).
- **FARE Mutual Mentoring Grant, Wichita State University** — proposal funded, May 2025 (Co-PI).

For collaboration and student opportunities, visit the [AIMS Lab]({{ '/aimslab/' | relative_url }}).
