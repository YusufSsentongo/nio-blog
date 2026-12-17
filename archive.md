---
layout: default
title: Archive
permalink: /archive/
---
{% assign all_posts = site.pages | where: 'is_post', true | sort: 'date' | reverse %}
{% assign now_epoch = site.time | date: '%s' | plus: 0 %}
<section class="archive-page article" aria-labelledby="archive-heading">
  <a class="back" href="{{ '/' | relative_url }}">← Back to home</a>
  <h1 id="archive-heading">Archive</h1>
  <p>Browse every published story by year and month.</p>
  {% assign current_year = '' %}
  {% assign current_month = '' %}
  {% assign visible_count = 0 %}
  {% for post in all_posts %}
    {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
    {% if post_epoch <= now_epoch %}
      {% assign year = post.date | date: '%Y' %}
      {% assign month = post.date | date: '%B' %}
      {% if year != current_year %}
        {% if current_month != '' %}</ul></section>{% endif %}
        {% if current_year != '' %}</div>{% endif %}
        <div class="archive-year"><h2>{{ year }}</h2>
        {% assign current_year = year %}
        {% assign current_month = '' %}
      {% endif %}
      {% if month != current_month %}
        {% if current_month != '' %}</ul></section>{% endif %}
        <section class="archive-month" aria-labelledby="month-{{ year }}-{{ post.date | date: '%m' }}">
          <h3 id="month-{{ year }}-{{ post.date | date: '%m' }}">{{ month }}</h3><ul class="archive-list">
        {% assign current_month = month %}
      {% endif %}
      <li><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%B %-d' }}</time><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></li>
      {% assign visible_count = visible_count | plus: 1 %}
    {% endif %}
  {% endfor %}
  {% if current_month != '' %}</ul></section></div>{% endif %}
  {% if visible_count == 0 %}<p class="empty">There are no stories in the archive yet.</p>{% endif %}
</section>
