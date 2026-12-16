---
layout: post
title: "Mathematics for Game Development"
category: "Mathematics"
topics: [game, maths]
description: "How coordinates, vectors and simple equations bring virtual worlds to life."
is_post: true
series: "Game Development Mathematics"
series_order: 1
date: 2026-12-16 00:00:00 +0300
permalink: /writing/2026/12/16/mathematics-for-game-development/
thumbnail: /posts/mathematics-for-game-development/images/vector-addition.svg
social_image: /posts/mathematics-for-game-development/images/social-preview.jpg
social_image_alt: "Two vectors and their resultant"
---


A game may begin as an idea: a character exploring a city, a car racing along a road, or a ball bouncing across a room. But to turn that idea into something playable, the computer needs precise instructions.

Where is the character? How fast is the car moving? Has the ball hit a wall? Mathematics gives us a way to answer these questions and describe how a game world changes over time.

The good news is that we do not need to master every branch of mathematics before making a game. We can begin with a few ideas and learn more as the game demands it.

## Coordinates: giving everything a place

Imagine a simple game viewed from above. We can describe a character's position using two numbers: an x-coordinate and a y-coordinate.

The position $$(100, 50)$$, for example, could mean 100 pixels to the right and 50 pixels down from the top-left corner of the screen. Many screen systems use this convention, although other game coordinate systems use different origins and directions.

If the character moves right by 20 pixels, the new position is $$(120, 50)$$. If the character moves down by 10 pixels, it becomes $$(120, 60)$$.

These small changes, repeated many times per second, create movement on the screen.

<figure class="post-figure">
  <img src="{{ '/posts/mathematics-for-game-development/images/Cartesian-coordinate-system.svg' | relative_url }}" alt="Cartesian coordinate plane with horizontal x-axis and vertical y-axis">
  <figcaption class="image-credit">A mathematical Cartesian plane has positive y upward, unlike many screen coordinate systems where y increases downward. Diagram: Kbolino, <a href="https://commons.wikimedia.org/wiki/File:Cartesian-coordinate-system.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

## Vectors: describing direction and movement

A vector combines quantities such as horizontal and vertical movement. In a two-dimensional game, we might represent velocity as:

$$
\text{velocity} = (3, 4)
$$

If those values are in pixels per second, the object moves 3 pixels to the right and 4 pixels down each second. Its speed is the length of the velocity vector:

$$
\text{speed} = \sqrt{3^2 + 4^2} = 5\ \text{pixels per second}
$$

Vectors are useful because movement is rarely limited to one direction. A character might walk diagonally, a projectile might travel towards a target, or a car might turn while moving forward.

<figure class="post-figure">
  <img src="{{ '/posts/mathematics-for-game-development/images/vector-addition.svg' | relative_url }}" alt="Two vectors shown head-to-tail and their resultant vector">
  <figcaption class="image-credit">Vector addition shown geometrically. Booyabazooka (author assumed on Commons), <a href="https://commons.wikimedia.org/wiki/File:Vector_Addition.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

### Keeping diagonal movement fair

Suppose pressing right produces a movement vector of $$(1, 0)$$, while pressing down produces $$(0, 1)$$. Pressing both might give $$(1, 1)$$.

The length of $$(1, 1)$$ is approximately 1.41, so the character would move about 41% faster diagonally if we used it without adjustment. To prevent this, we can **normalise** the vector: divide it by its length to keep the direction but give it a length of one.

Then we multiply by the intended speed. If there is no input, the vector is $$(0, 0)$$, so we leave it alone rather than dividing by zero.

## Time: making movement consistent

A game updates repeatedly. Each update advances the game world by a small amount of time, often called *delta time*.

A basic position update is:

$$
\text{new position} = \text{current position} + \text{velocity} \times \text{delta time}
$$

Suppose a character moves at 120 pixels per second. If an update represents 0.02 seconds, the character moves:

$$
120 \times 0.02 = 2.4\ \text{pixels}
$$

Using elapsed time helps keep movement consistent across different frame rates. Without it, moving a fixed number of pixels per frame would make the game run faster on a device displaying more frames per second.

## Trigonometry: moving at an angle

Angles become useful when an object can point or move in different directions. If an object moves at speed $$s$$ and angle $$\theta$$, its horizontal and vertical velocity components can be calculated as:

$$
\text{velocity}_x = s \times \cos(\theta)
$$

$$
\text{velocity}_y = s \times \sin(\theta)
$$

For example, at an angle of $$0^\circ$$, cosine is 1 and sine is 0, so the movement is entirely horizontal. At $$90^\circ$$, it is entirely vertical. The apparent direction on screen depends on the coordinate convention: if positive y points down, positive vertical velocity moves down.

This idea can be used to move a car in the direction it faces, fire a projectile, or rotate an enemy towards the player. Many programming libraries expect angles in radians, so the angle units matter too.

<figure class="post-figure">
  <img src="{{ '/posts/mathematics-for-game-development/images/unit-circle.svg' | relative_url }}" alt="Unit-circle triangle showing an angle and the sine and cosine components">
  <figcaption class="image-credit">The unit-circle triangle relates an angle to its cosine and sine components. Stephan Kulla, <a href="https://commons.wikimedia.org/wiki/File:Sinus_und_Kosinus_am_Einheitskreis_1.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption>
</figure>

## Collision detection: knowing when objects meet

A game must often decide whether two objects overlap. Has the player touched a wall? Did a projectile hit an enemy? Has a car reached an obstacle?

One simple method is to surround each object with a rectangle. Two rectangles overlap when their horizontal ranges overlap *and* their vertical ranges overlap. This approach is fast and works well for many objects, though a rectangle may not match an irregular shape perfectly.

For circular objects, we can compare the distance between their centres with the sum of their radii. If the distance is smaller, the circles overlap. If it equals the sum, they just touch.

<figure class="post-figure">
  <img src="{{ '/posts/mathematics-for-game-development/images/Two_overlapping_circles_with_small_distance.svg' | relative_url }}" alt="Two overlapping circles with distance between centres smaller than the sum of their radii">
  <figcaption class="image-credit">Two circles overlap when their centre distance is less than the sum of their radii. R. J. Mathar, <a href="https://commons.wikimedia.org/wiki/File:Two_overlapping_circles_with_small_distance.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>

Collision detection tells us that contact has occurred. The game still needs a response: stop the player, reduce health, play a sound, or bounce an object away.

## Simple physics: acceleration and gravity

Velocity describes how position changes. **Acceleration** describes how velocity changes.

A simple update for vertical motion might be:

$$
\text{new vertical velocity} = \text{current vertical velocity} + \text{gravity} \times \text{delta time}
$$

We can then use the updated velocity to change position. Repeating this creates an object that speeds up as it falls. A jump can start with an upward velocity; gravity then slows the rise and pulls the character back down.

This is an approximation, not a complete simulation of the real world. In games, the goal is often to create motion that *feels right*, rather than reproduce nature perfectly. A jump may need to be higher, quicker, or more forgiving than a real one.

## From two dimensions to three

A three-dimensional game adds another coordinate, commonly called z. Position becomes something like $$(x, y, z)$$, and we can use vectors to describe movement through space in three directions.

A camera also needs to turn the positions of objects in the game world into positions on a two-dimensional screen. Perspective makes distant objects appear smaller and closer objects appear larger.

There is more mathematics behind this, including matrices and transformations. But the foundation is familiar: points, directions, angles, and rules for changing them.

## Learning through making

The most useful mathematical idea is often the one that solves the problem in front of us. If a character moves too fast diagonally, vectors help. If a car needs to turn, trigonometry helps. If an object falls, acceleration gives us a place to start.

A small project can bring these ideas together: move a character around a room, add walls, and make a ball bounce. Each feature creates a reason to learn the mathematics behind it.

Mathematics does not take the creativity out of game development. It gives ideas a way to move, interact, and become playable.
