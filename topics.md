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
---
<section class="topics-page" aria-labelledby="topics-heading">
  <a class="back" href="{{ '/' | relative_url }}">← Back to home</a>
  <h1 id="topics-heading">Topics</h1>
  <p class="topics-intro">Choose a topic to explore its posts.</p>
  <nav class="topic-menu" aria-label="Choose a topic">
    {% for topic in page.topics %}
    <a class="topic-link" href="#topic-{{ topic.name | slugify | escape }}">{{ topic.name | escape }}</a>
    {% endfor %}
  </nav>
  {% for topic in page.topics %}
  <section class="topic-results" id="topic-{{ topic.name | slugify | escape }}" aria-labelledby="heading-{{ topic.name | slugify | escape }}">
    <div class="sectionhead"><h2 id="heading-{{ topic.name | slugify | escape }}">{{ topic.name | escape }}</h2></div>
    {% assign matched = false %}
    {% for post in site.posts %}
      {% if post.topics contains topic.abbreviation %}
        {% assign matched = true %}
        <article class="post"><div class="date"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%B %-d, %Y' }}</time></div><div><h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3><p>{{ post.description | default: post.excerpt | strip_html | truncate: 150 | escape }}</p></div><a class="post-arrow" href="{{ post.url | relative_url }}" aria-label="Read {{ post.title | escape }}">↗</a></article>
      {% endif %}
    {% endfor %}
    {% unless matched %}<p class="empty">No posts in this topic yet.</p>{% endunless %}
  </section>
  {% endfor %}
</section>
