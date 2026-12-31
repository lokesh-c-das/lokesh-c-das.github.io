---
layout: page
permalink: /aimslab/
title: AIMS Lab
description: Artificial Intelligence, Mobility and Safety Research Lab · Wichita State University
nav: true
nav_order: 5
---

The AIMS Lab investigates machine learning, intelligent transportation, connected and autonomous vehicles, and AI for safe, reliable intelligent systems.

## Faculty director

<div class="person-row director"><img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Lokesh Das"><div><h3>Dr. Lokesh Das</h3><p class="person-role">Assistant Professor · Lab Director</p><p>School of Computing, Wichita State University</p><a href="{{ '/' | relative_url }}">Academic profile</a> · <a href="mailto:lokesh.das@wichita.edu">Email</a></div></div>

## Ph.D. students

<div class="person-row">
  <img src="{{ '/assets/img/phd_students/yassine_ibork.jpg' | relative_url }}" alt="Yassine Ibork">
  <div><h3>Yassine Ibork</h3><p class="person-role">Ph.D. student · Joined Spring 2025</p><p>Yassine researches connected and autonomous vehicles using modern machine learning, with a focus on reinforcement learning and federated learning. He earned his bachelor's degree in Computer Science from Al Akhawayn University, Morocco.</p><div class="research-tags"><span>Reinforcement learning</span><span>Federated learning</span><span>Intelligent transportation systems</span><span>Deep learning</span></div></div>
</div>
<div class="person-row">
  <img src="{{ '/assets/img/phd_students/nguyen_ha.jpg' | relative_url }}" alt="Nhat Ha Nguyen">
  <div><h3>Nhat Ha Nguyen</h3><p class="person-role">Ph.D. student · Joined Fall 2025</p><p>Ha studies reinforcement learning applications in healthcare and autonomous systems. Prior to her Ph.D., she worked on a NASA-sponsored space manufacturing project and as a data product manager in biotechnology and fintech. She earned her bachelor's degree in Electrical and Electronics Engineering from New York University.</p><div class="research-tags"><span>Reinforcement learning</span><span>Deep learning</span><span>Computer vision</span><span>Cybersecurity</span></div></div>
</div>
<div class="person-row">
  <div class="person-initials" aria-hidden="true">SU</div>
  <div>
    <h3>Sudip Sengupta</h3><p class="person-role">Ph.D. student · Joined Fall 2026</p>
    <p></p><div class="research-tags"><span>Reinforcement learning</span><span>Deep learning</span><span>Computer vision</span><span>Cybersecurity</span></div>
  </div>
</div>

## Alumni

<div class="lab-alumni">
  {% for alumnus in site.data.alumni %}
  <div class="person-row">
    {% if alumnus.photo and alumnus.photo != empty %}
      <img src="{{ alumnus.photo | relative_url }}" alt="{{ alumnus.name | escape }}" loading="lazy">
    {% else %}
      <div class="person-initials" aria-hidden="true">{% if alumnus.initials %}{{ alumnus.initials | upcase | escape }}{% else %}{{ alumnus.name | slice: 0, 1 | upcase | escape }}{% endif %}</div>
    {% endif %}
    <div>
      <h3>{{ alumnus.name | escape }}</h3>
      {% if alumnus.degree or alumnus.graduation_year %}
      <p class="person-role">{% if alumnus.degree %}{{ alumnus.degree | escape }}{% endif %}{% if alumnus.graduation_year %}{% if alumnus.degree %} · {% endif %}Class of {{ alumnus.graduation_year | escape }}{% endif %}</p>
      {% endif %}
      {% if alumnus.current_position %}<p><strong>Current position:</strong> {{ alumnus.current_position | escape }}</p>{% endif %}
      {% if alumnus.research %}<p>{{ alumnus.research | escape }}</p>{% endif %}
      {% if alumnus.website %}<a href="{{ alumnus.website | escape }}">Profile</a>{% endif %}
    </div>
  </div>
  {% else %}
  <p class="alumni-empty">Alumni profiles will be added here.</p>
  {% endfor %}
</div>

**Lab office:** 330 Wallace Hall, 1845 Fairmount St., Wichita, KS 67260.

<aside class="opportunity"><h2>Prospective students</h2><p>I am looking for a self-motivated Ph.D. student to join the lab. A strong foundation in machine learning, statistics, probability and Python is encouraged. Send your CV and research interests to <a href="mailto:lokesh.das@wichita.edu">lokesh.das@wichita.edu</a>.</p></aside>
