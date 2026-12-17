---
layout: default
title: Article series
permalink: /series/
---
{% assign all_posts = site.pages | where: 'is_post', true | sort: 'date' %}
{% assign now_epoch = site.time | date: '%s' | plus: 0 %}
{% assign series_names = '' %}
{% for post in all_posts %}
  {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
  {% if post.series and post_epoch <= now_epoch %}{% capture series_names %}{{ series_names }}|{{ post.series }}{% endcapture %}{% endif %}
{% endfor %}
{% assign series_names = series_names | split: '|' | uniq | sort_natural %}
<section class="series-page article" aria-labelledby="series-heading">
  <a class="back" href="{{ '/' | relative_url }}">← Back to home</a>
  <h1 id="series-heading">Article series</h1>
  <p>Follow connected stories in order, from the first part onward.</p>
  {% assign series_count = 0 %}
  {% for series_name in series_names %}
    {% if series_name != '' %}
      {% assign series_posts = all_posts | where: 'series', series_name | sort: 'series_order' %}
      {% assign published_count = 0 %}
      {% for post in series_posts %}
        {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
        {% if post_epoch <= now_epoch and post.series_order %}{% assign published_count = published_count | plus: 1 %}{% endif %}
      {% endfor %}
      {% if published_count > 0 %}
      <section class="series-group" aria-labelledby="series-{{ series_name | slugify }}">
        <div class="sectionhead"><h2 id="series-{{ series_name | slugify }}">{{ series_name | escape }}</h2><span>{{ published_count }} {% if published_count == 1 %}part{% else %}parts{% endif %}</span></div>
        <ol class="series-list">
          {% for post in series_posts %}
            {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
            {% if post_epoch <= now_epoch and post.series_order %}
            <li><span class="series-part">Part {{ post.series_order }}</span><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%B %-d, %Y' }}</time></li>
            {% endif %}
          {% endfor %}
        </ol>
      </section>
      {% assign series_count = series_count | plus: 1 %}
      {% endif %}
    {% endif %}
  {% endfor %}
  {% if series_count == 0 %}<p class="empty">There are no article series to explore yet.</p>{% endif %}
</section>
