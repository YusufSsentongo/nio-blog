---
layout: post
title: "Basic Physics for Game Development"
category: "Physics"
topics: [physics, game]
description: "Use forces, gravity, time steps and collision checks to build believable game motion."
is_post: true
date: 2026-12-16 10:00:00 +0300
permalink: /writing/2026/12/16/basic-physics-for-game-development/
thumbnail: /posts/basic-physics-for-game-development/images/thumbnail.svg
social_image: /posts/basic-physics-for-game-development/images/social-preview.jpg
social_image_alt: "A ball follows a curved path above a ground line"
---

A game character jumps, a ball arcs toward a goal, or a crate slides across a floor. These motions look natural when the game updates position according to simple physical rules. The aim is not always to copy reality exactly; it is to make movement understandable, consistent and fun.

## Choose coordinates and units

First decide how the world is measured. In this article, x points right, y points up, distance is measured in metres (m), and time in seconds (s). A position is a pair such as $$\mathbf{p}=(x,y)=(2\,\mathrm{m},1\,\mathrm{m})$$. Many screens instead have y increasing downward, so convert coordinates at the rendering boundary or change the signs consistently.

Use SI units internally when practical: mass in kilograms (kg), velocity in metres per second (m/s), and acceleration in metres per second squared (m/s²). A game can scale metres to pixels when drawing, but mixing pixels, seconds and real-world forces without a conversion makes tuning confusing.

<figure class="post-figure">
  <img src="{{ '/posts/basic-physics-for-game-development/images/Cartesian-coordinate-system.svg' | relative_url }}" alt="Cartesian coordinate plane with perpendicular horizontal and vertical axes">
  <figcaption class="image-credit">Cartesian coordinate plane. Kbolino, <a href="https://commons.wikimedia.org/wiki/File:Cartesian-coordinate-system.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

## Motion: position, velocity and acceleration

Velocity tells how quickly position changes. If an object moves at constant velocity $$\mathbf{v}=(3,0)\,\mathrm{m/s}$$, after two seconds it has moved six metres right. Speed is the magnitude of velocity; velocity also carries direction. Acceleration tells how quickly velocity changes and is measured in m/s².

Newton's laws connect motion to forces. The first law says velocity stays constant unless a net external force acts. The second law gives the central game-physics rule: $$\sum\mathbf{F}=m\mathbf{a}$$, where net force $$\sum\mathbf{F}$$ is in newtons (N), mass $$m$$ is in kg, and acceleration $$a$$ is in m/s². One newton is one kg·m/s². A force of 10 N on a 2 kg object produces 5 m/s² acceleration. The third law says interacting bodies exert equal and opposite forces on each other; those forces act on different bodies, so they do not cancel on one object.

For many simple games, we prescribe acceleration directly instead of calculating every force. Near Earth's surface, gravity is approximately $$\mathbf{g}=(0,-9.81)\,\mathrm{m/s^2}$$ with our y-up convention. A jump begins with positive vertical velocity; gravity reduces it, brings the character to a peak, then accelerates it downward.

## Projectile motion: a worked example

Ignore air resistance and let gravity be constant. Horizontal acceleration is zero, so horizontal velocity stays fixed. With initial position $$(x_0,y_0)$$ and velocity $$(v_x,v_y)$$, the ideal trajectory is:

$$
x(t)=x_0+v_xt \\
y(t)=y_0+v_yt-\frac{1}{2}gt^2
$$

Here $$g=9.81\,\mathrm{m/s^2}$$ is the positive magnitude of downward gravity; the minus sign expresses that it points toward negative y. Suppose a ball launches from $$(0,0)\,\mathrm{m}$$ at $$(6,8)\,\mathrm{m/s}$$. After $$t=0.5\,\mathrm{s}$$, it is at $$x=6\times0.5=3\,\mathrm{m}$$ and $$y=8\times0.5-\frac{1}{2}\times9.81\times0.5^2=2.77\,\mathrm{m}$$ (rounded). Its vertical velocity is $$8-9.81\times0.5=3.10\,\mathrm{m/s}$$, so it is still rising. This gives a predictable arc; a game can adjust launch speed or gravity to suit its feel.

## Simulating motion one step at a time

A computer approximates continuous motion in small time steps. Let $$dt$$ be the step duration in seconds. A useful method is **semi-implicit Euler**: update velocity from acceleration, then update position using the new velocity. For constant acceleration its error shrinks as the step gets smaller, and it tends to behave better than updating position first in many game simulations.

```text
# One fixed simulation step; units are metres and seconds
vy += gravity * dt
x  += vx * dt
y  += vy * dt
```

In real code, keep $$dt$$ fixed (for example, $$1/120$$ s) and run zero, one or several physics steps to catch up with elapsed frame time. A variable, unusually large step can make motion unstable or let fast objects pass through thin obstacles. Rendering may happen at a different rate from physics.

## Overlap is not the whole collision

Collision detection asks whether shapes touch or overlap; collision response decides what happens next, such as stopping, bouncing or applying damage. For circles with centre distance $$d$$ and radii $$r_1$$, $$r_2$$, they overlap when $$d<r_1+r_2$$. Equal values mean they just touch. The pictured circles illustrate this geometric test.

<figure class="post-figure">
  <img src="{{ '/posts/basic-physics-for-game-development/images/Two_overlapping_circles_with_small_distance.svg' | relative_url }}" alt="Two intersecting circles with centre distance less than the sum of their radii">
  <figcaption class="image-credit">Overlapping circles and centre distance. R. J. Mathar, <a href="https://commons.wikimedia.org/wiki/File:Two_overlapping_circles_with_small_distance.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption>
</figure>

A discrete overlap check can miss a fast object that crosses a wall between steps; smaller steps, substeps or a swept collision test can help. This simple model also omits drag and wind. If air resistance matters, add a drag force opposite velocity (often proportional to speed at low speeds, or to speed squared at higher speeds) and recalculate acceleration using $$\sum\mathbf{F}=m\mathbf{a}$$.

## Try it

A ball starts at $$(0,0)\,\mathrm{m}$$ with velocity $$(4,6)\,\mathrm{m/s}$$. Ignore drag and use $$g=10\,\mathrm{m/s^2}$$. Where is it after $$0.5\,\mathrm{s}$$? **Answer:** $$x=4\times0.5=2\,\mathrm{m}$$; $$y=6\times0.5-\frac{1}{2}\times10\times0.5^2=1.75\,\mathrm{m}$$. It is at $$(2,1.75)\,\mathrm{m}$$. Change one starting value in a small prototype and observe how the arc changes—that is often the fastest route from equations to satisfying game feel.
