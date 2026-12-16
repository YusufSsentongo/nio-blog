---
layout: post
title: "Intermediate Mathematics for Game Development"
category: "Mathematics"
topics: [maths, game]
description: "Use dot and cross products, affine matrices, interpolation and collision tests to build reliable game behaviour."
is_post: true
series: "Game Development Mathematics"
series_order: 2
date: 2026-12-16 10:00:00 +0300
permalink: /writing/2026/12/16/intermediate-mathematics-for-game-development/
thumbnail: /posts/intermediate-mathematics-for-game-development/images/Cartesian-coordinate-system.svg
social_image: /posts/intermediate-mathematics-for-game-development/images/social-preview.jpg
social_image_alt: "A Cartesian coordinate plane"
---

With basic vectors in hand, compare directions, transform objects and detect contact—the math behind aiming, animation and game physics. Consistent conventions make these tools dependable.

## Conventions: decide before calculating

This article uses column vectors, with points written as $$p = (x, y, 1)^\mathsf{T}$$. In the mathematical world, positive $$x$$ points right, positive $$y$$ points up, and positive $$z$$ points toward the viewer. Angles are measured counter-clockwise when viewed from $$+z$$, and trigonometric functions use radians unless stated otherwise. A screen may instead have $$y$$ increasing downward; convert coordinates at the boundary or deliberately adjust the sign conventions.

<figure class="post-figure">
  <img src="{{ '/posts/intermediate-mathematics-for-game-development/images/Cartesian-coordinate-system.svg' | relative_url }}" alt="Cartesian coordinate plane with perpendicular horizontal and vertical axes">
  <figcaption class="image-credit">Coordinate axes establish the directions used in vector and matrix calculations. Diagram: Kbolino, <a href="https://commons.wikimedia.org/wiki/File:Cartesian-coordinate-system.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

## Dot product: angles and shadows

For vectors $$a = (a_x, a_y, a_z)$$ and $$b = (b_x, b_y, b_z)$$, their dot product is:

$$a \cdot b = a_x b_x + a_y b_y + a_z b_z = \lVert a \rVert \lVert b \rVert \cos \theta$$

Here $$\theta$$ is the angle between the vectors. For nonzero vectors, $$\cos \theta = \frac{a \cdot b}{\lVert a \rVert \lVert b \rVert}$$: a positive result means an acute angle, zero means perpendicular, and a negative result means obtuse. In code, clamp the computed cosine to $$[-1, 1]$$ before applying `acos`, because rounding can produce values just outside that range.

**Worked example.** Let $$a = (3, 4)$$ and $$b = (4, 0)$$. Then $$a \cdot b = 12$$, $$\lVert a \rVert = 5$$, and $$\lVert b \rVert = 4$$, so $$\cos \theta = \frac{12}{20} = 0.6$$ and $$\theta \approx 53.13^\circ$$. This can test whether a target is within a character's forward-facing cone. In C#-style code, compare against the cone's half-angle:

```csharp
Vector3 toTarget = target - position;
bool inFront = toTarget.LengthSquared() > 0 &&
    Vector3.Dot(forward.Normalized(), toTarget.Normalized()) > MathF.Cos(halfAngle);
```

The projection of $$a$$ onto $$b$$ is the part of $$a$$ pointing along $$b$$:

$$\operatorname{proj}_b(a) = \frac{a \cdot b}{b \cdot b} b$$

For the same vectors, the coefficient is $$\frac{12}{16} = 0.75$$, giving projection $$(3, 0)$$. The perpendicular remainder is $$a - \operatorname{proj}_b(a) = (0, 4)$$. Projection is undefined when $$b$$ is the zero vector, so guard against a near-zero denominator in real code.

## Cross product: side and orientation

In three dimensions, $$a \times b$$ is perpendicular to both vectors. Its magnitude is $$\lVert a \rVert \lVert b \rVert \sin \theta$$, and its direction follows the right-hand rule: curl the fingers from $$a$$ toward $$b$$; the thumb points along the result. For the basis vectors, $$(1,0,0) \times (0,1,0) = (0,0,1)$$. Reversing the order flips the result: $$b \times a = -(a \times b)$$.

This gives a useful left-versus-right test. In a 2D $$x$$-$$y$$ plane, the $$z$$ component is the determinant $$a_x b_y - a_y b_x$$: positive means $$b$$ is counter-clockwise from $$a$$ under our $$+y$$-up convention; negative means clockwise. If screen $$y$$ increases downward, the same numerical sign appears visually reversed. Keep the algebraic convention clear, especially when mixing screen and world coordinates.

<figure class="post-figure">
  <img src="{{ '/posts/intermediate-mathematics-for-game-development/images/vector-addition.svg' | relative_url }}" alt="Vectors arranged head-to-tail with their resultant direction">
  <figcaption class="image-credit">A vector diagram provides a geometric view of direction and combination. Booyabazooka (author assumed on Commons), <a href="https://commons.wikimedia.org/wiki/File:Vector_Addition.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

## Matrices: transform points in a chosen order

Homogeneous coordinates let translation, rotation and scaling use one matrix format. With column vectors, a 2D translation by $$(t_x,t_y)$$ is:

$$T = \begin{bmatrix}1&0&t_x\\0&1&t_y\\0&0&1\end{bmatrix}$$

A counter-clockwise rotation by angle $$\theta$$ is $$R = \begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}$$; scaling by $$(s_x,s_y)$$ is $$S = \begin{bmatrix}s_x&0&0\0&s_y&0\0&0&1\end{bmatrix}$$. Apply a matrix by multiplying it by the column point. In a product $$TRSp$$, the rightmost operation acts first: scale, then rotate, then translate.

**Worked example.** Start at $$(1,0)$$, scale by 2, rotate $$90^\circ$$ counter-clockwise, then translate by $$(3,1)$$. The point becomes $$(2,0)$$, then $$(0,2)$$, then $$(3,3)$$. Thus $$TRSp = (3,3,1)^\mathsf{T}$$. Changing the order changes the result: translating $$(1,0)$$ to $$(4,1)$$ and then scaling by 2 gives $$(8,2)$$, not $$(3,3)$$. This order distinction matters for pivots, parent-child transforms and camera-relative motion. A rotation about pivot $$c$$ can be built as $$T(c)RT(-c)$$.

## Interpolation and frame-rate

Linear interpolation is $$\operatorname{lerp}(a,b,t) = a + t(b-a)$$. At $$t=0$$ it is $$a$$; at $$t=1$$ it is $$b$$. For animation progress, clamp $$t$$ to $$[0,1]$$. At 60% between positions 10 and 30, $$\operatorname{lerp}(10,30,0.6) = 22$$.

For constant velocity, update position with $$p_{\text{new}} = p + v\,dt$$, where $$dt$$ is elapsed seconds. This avoids making speed depend on frames per second. For smoothing toward a target, repeatedly using a fixed interpolation fraction per frame is frame-rate dependent. Instead use $$\alpha = 1 - e^{-\lambda dt}$$ and $$p_{\text{new}} = p + \alpha(\text{target}-p)$$, where $$\lambda$$ controls responsiveness. A 60-Hz game and a 30-Hz game then approach the target at nearly the same rate over equal elapsed time:

```csharp
position += velocity * dt;
float alpha = 1f - MathF.Exp(-lambda * dt);
position += alpha * (target - position);
```

## Collision: overlap is not always enough

Axis-aligned bounding boxes (AABBs) overlap when their intervals overlap on every axis. For two 2D boxes with centre positions $$p_1,p_2$$ and half-sizes $$h_1,h_2$$, overlap occurs if $$|p_{1x}-p_{2x}| \le h_{1x}+h_{2x}$$ and $$|p_{1y}-p_{2y}| \le h_{1y}+h_{2y}$$. The test is fast, but rotated objects need oriented boxes or another shape test.

A fast projectile can pass completely through a thin wall between updates, even if it was outside the wall at both sampled positions. This is tunnelling. For such cases, use a swept test over the path during $$dt$$, reduce the physics step, or use continuous collision detection. Broad-phase tests can first identify likely pairs; more precise narrow-phase tests then check those pairs.

## Try it

1. Find the angle between $$u=(1,2)$$ and $$v=(2,1)$$. 2. In our $$+y$$-up convention, is $$(1,0)$$ to $$(0,-1)$$ clockwise or counter-clockwise? 3. Scale $$(2,1)$$ uniformly by 3, rotate it $$90^\circ$$ counter-clockwise, then translate by $$(1,2)$$.

**Answers:** 1. The dot product $$u\cdot v=4$$ and both lengths are $$\lVert u\rVert=\lVert v\rVert=\sqrt{5}$$, so $$\cos\theta=\frac45$$ and $$\theta\approx36.87^\circ$$. 2. Clockwise: the 2D determinant is $$-1$$. 3. Scaling gives $$(6,3)$$, rotation gives $$(-3,6)$$, and translation gives $$(-2,8)$$.

A reliable implementation comes from more than memorizing formulas: make axes, units, vector orientation and matrix order explicit, then test a small numerical example before integrating the math into a game system.
