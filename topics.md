---
layout: default
title: Topics
permalink: /topics/
topics:
  - name: Game Development
    abbreviation: game
  - name: Drawing
    abbreviation: draw
  - name: Mathematics
    abbreviation: maths
  - name: Physics
    abbreviation: physics
---
{% assign all_posts = site.pages | where: 'is_post', true | sort: 'date' | reverse %}
{% assign now_epoch = site.time | date: '%s' | plus: 0 %}
<section class="topics-page" aria-labelledby="topics-heading">
  <a class="back" href="{{ '/' | relative_url }}">← Back to home</a>
  <h1 id="topics-heading">Topics</h1>
  <p class="topics-intro">Choose a topic to explore its posts.</p>
  <nav class="topic-menu topic-grid" aria-label="Choose a topic">
    {% for topic in page.topics %}
      {% assign topic_image = nil %}
      {% for post in all_posts %}
        {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
        {% if post_epoch <= now_epoch and post.topics contains topic.abbreviation and post.thumbnail %}
          {% assign topic_image = post.thumbnail %}
          {% break %}
        {% endif %}
      {% endfor %}
      <a class="topic-link topic-card" data-topic-target="topic-{{ topic.name | slugify }}" href="#topic-{{ topic.name | slugify }}">
        <img class="topic-card-image" src="{{ topic_image | default: '/assets/images/default-post.svg' | relative_url }}" alt="" loading="lazy">
        <span class="topic-card-name">{{ topic.name | escape }}</span>
      </a>
    {% endfor %}
  </nav>
  {% for topic in page.topics %}
  {% assign matched_count = 0 %}
  {% for post in all_posts %}
    {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
    {% if post_epoch <= now_epoch and post.topics contains topic.abbreviation %}{% assign matched_count = matched_count | plus: 1 %}{% endif %}
  {% endfor %}
  <section class="topic-results" id="topic-{{ topic.name | slugify }}" aria-labelledby="heading-{{ topic.name | slugify }}">
    <div class="sectionhead"><h2 id="heading-{{ topic.name | slugify }}">{{ topic.name | escape }}</h2><span>{{ matched_count }} {% if matched_count == 1 %}story{% else %}stories{% endif %}</span></div>
    {% for post in all_posts %}
      {% assign post_epoch = post.date | date: '%s' | plus: 0 %}
      {% if post_epoch <= now_epoch and post.topics contains topic.abbreviation %}
        {% assign search_description = post.description | default: post.excerpt | strip_html | normalize_whitespace %}
        <article class="post" data-search="{{ post.title | escape }} {{ search_description | escape }} {{ topic.name | escape }}">
          <div class="date"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%B %-d, %Y' }}</time></div>
          <a class="post-thumb" href="{{ post.url | relative_url }}" tabindex="-1" aria-hidden="true"><img src="{% if post.thumbnail %}{{ post.thumbnail | relative_url }}{% else %}{{ '/assets/images/default-post.svg' | relative_url }}{% endif %}" alt="" loading="lazy"></a>
          <div><h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3><p>{{ post.description | default: post.excerpt | strip_html | truncate: 150 | escape }}</p></div>
          <a class="post-arrow" href="{{ post.url | relative_url }}" aria-label="Read {{ post.title | escape }}" aria-hidden="true" tabindex="-1">↗</a>
        </article>
      {% endif %}
    {% endfor %}
    {% if matched_count == 0 %}<p class="empty">There are no stories in this topic yet.</p>{% endif %}
  </section>
  {% endfor %}
</section>
