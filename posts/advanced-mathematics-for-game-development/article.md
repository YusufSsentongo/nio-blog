---
layout: post
title: "Advanced Mathematics for Game Development"
category: "Mathematics"
topics: [maths, game]
description: "Quaternions, 3D transforms, optimization and stable simulation—made practical for game developers."
is_post: true
series: "Game Development Mathematics"
series_order: 3
date: 2026-12-16 10:00:00 +0300
permalink: /writing/2026/12/16/advanced-mathematics-for-game-development/
thumbnail: /posts/advanced-mathematics-for-game-development/images/thumbnail.svg
social_image: /posts/advanced-mathematics-for-game-development/images/social-preview.jpg
social_image_alt: "A wireframe cube, rotation arc and plotted curve"
---

Advanced game mathematics is about choosing representations that behave predictably.

**Conventions:** vectors are columns; transforms act on the left; rotations are active and right-handed; angles are in radians; and world-space y points upward. Engines differ, so always check their axis, handedness, matrix layout and depth conventions before copying a formula.

## Orientations: why quaternions help

A 3D orientation can be represented by a unit quaternion $$q=(w,x,y,z)$$, where $$w$$ is the scalar part. For a unit axis $$\mathbf{a}=(a_x,a_y,a_z)$$ and rotation angle $$\theta$$, the corresponding quaternion is:

$$
q=\left(\cos\frac{\theta}{2},\ a_x\sin\frac{\theta}{2},\ a_y\sin\frac{\theta}{2},\ a_z\sin\frac{\theta}{2}\right)
$$

The half-angle is essential. To rotate a vector $$\mathbf{p}$$, treat it as the pure quaternion $$(0,\mathbf{p})$$ and compute $$q(0,\mathbf{p})q^{-1}$$; for unit $$q$$, its inverse is its conjugate $$(w,-x,-y,-z)$$. This preserves vector length and avoids the axis-lock problem that can arise when three Euler angles are composed. Euler angles remain convenient for controls and inspection, but their order matters and some orientations lose one independent rotation axis.

<figure class="post-figure">
  <img src="{{ '/posts/advanced-mathematics-for-game-development/images/unit-circle.svg' | relative_url }}" alt="Unit circle showing how cosine and sine encode the coordinates of a rotating direction">
  <figcaption class="image-credit">The circle relates angle to cosine and sine; a 3D axis-angle quaternion uses the same functions at half the rotation angle. Diagram: Stephan Kulla, <a href="https://commons.wikimedia.org/wiki/File:Sinus_und_Kosinus_am_Einheitskreis_1.svg">Wikimedia Commons</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption>
</figure>

A subtle fact is that $$q$$ and $$-q$$ encode the same physical orientation: both produce the same rotated vector. Thus unit quaternions double-cover 3D rotations. Floating-point updates also introduce small length errors, so periodically normalize: $$q\leftarrow\frac{q}{\sqrt{w^2+x^2+y^2+z^2}}$$. Guard against a near-zero norm rather than dividing by it. For smooth interpolation, if the dot product of endpoint quaternions is negative, negate one endpoint first; then use spherical interpolation (`slerp`) to follow the shorter arc. Linear interpolation followed by normalization (`nlerp`) is cheaper and often sufficient for small changes.

## Transformations and the camera

A point in local object coordinates can be translated, rotated and scaled using a $$4\times4$$ homogeneous matrix. With column vectors, a typical pipeline is $$\mathbf{p}_{\mathrm{clip}}=PVM\mathbf{p}_{\mathrm{local}}$$: model matrix $$M$$ places the object in the world, view matrix $$V$$ transforms world coordinates into camera coordinates, and projection matrix $$P$$ maps camera coordinates into clip space. The view matrix is the inverse of the camera's world transform. Multiplication order matters: applying $$A$$ then $$B$$ gives $$BA\mathbf{p}$$ under this convention.

<figure class="post-figure">
  <img src="{{ '/posts/advanced-mathematics-for-game-development/images/Cartesian-coordinate-system.svg' | relative_url }}" alt="Cartesian coordinate axes illustrating that a point's coordinates depend on its reference frame">
  <figcaption class="image-credit">Coordinate axes are the starting point for defining local, world and camera frames. Diagram: Kbolino, <a href="https://commons.wikimedia.org/wiki/File:Cartesian-coordinate-system.svg">Wikimedia Commons</a>, released to the <a href="https://creativecommons.org/publicdomain/mark/1.0/">public domain</a>.</figcaption>
</figure>

Perspective projection makes distant objects appear smaller. After projection, the GPU divides clip-space x, y and z by clip-space w; this perspective divide is why depth and apparent size change with distance. APIs differ in clip-depth range and screen direction; do not copy a projection matrix blindly. Points use homogeneous $$w=1$$; directions use $$w=0$$ so translation does not affect them. Surface normals need special care: under non-uniform scaling, transform them by the inverse-transpose of the model's linear part, then normalize.

## Calculus turns tuning into a search

Suppose a game mechanic has parameters $$\theta$$—perhaps jump strength and gravity—and a measurable loss $$L(\theta)$$ describing how far the resulting jump misses a target. The gradient $$\nabla L$$ points toward the direction of greatest local increase. Gradient descent takes the opposite direction:

$$
\theta_{\mathrm{next}}=\theta_{\mathrm{now}}-\eta\nabla L(\theta_{\mathrm{now}})
$$

Here $$\eta$$ is the learning rate. For a simple one-parameter example, let $$L(x)=(x-3)^2$$. At $$x=1$$, the derivative is $$2(x-3)=-4$$; with $$\eta=0.1$$, the next value is $$1-0.1(-4)=1.4$$, closer to the minimum at 3. In practice the loss may be non-smooth or noisy, and a learning rate that is too large can overshoot. Use it to fit animation, tune bots or optimize procedural systems; not every gameplay choice should be automated.

## Numerical integration and stability

Continuous motion must be advanced in discrete time steps. For acceleration $$a$$, semi-implicit Euler updates velocity first, then position:

$$
v_{\mathrm{next}}=v_{\mathrm{now}}+a\,\Delta t \\
p_{\mathrm{next}}=p_{\mathrm{now}}+v_{\mathrm{next}}\,\Delta t
$$

With upward-positive y, gravity is $$a_y=-9.8\,\mathrm{m/s^2}$$. At $$\Delta t=0.02\,\mathrm{s}$$, vertical velocity changes by $$-0.196\,\mathrm{m/s}$$. This method is simple and often behaves better for game physics than explicit Euler ($$p_{\mathrm{next}}=p_{\mathrm{now}}+v_{\mathrm{now}}\,\Delta t$$), especially for springs, but it is not unconditionally stable. A large step can make a spring oscillate wildly or cause an object to tunnel through a thin wall.

Use a fixed simulation step with an accumulator, and render between the previous and current states for smooth display. If a frame is late, take several bounded simulation steps rather than one enormous step; collision systems may need substeps or continuous collision detection. Smaller steps usually reduce integration error, at extra CPU cost, but the stable step size depends on the fastest dynamics in the system. Solver iterations and damping matter too.

## Interpolation and practical checks

For positions $$A$$ and $$B$$, linear interpolation is $$P(t)=(1-t)A+tB$$, with $$0\le t\le1$$. It is useful for moving platforms and blending simulation states, but it travels at constant speed only along a straight segment. A spline can make a curved camera path; parameter spacing may still need adjustment for nearly constant speed. For orientation, use quaternion `slerp`, not component-by-component Euler interpolation, when smooth rotation across angle boundaries matters.

**Quick questions and answers**

**Why does a quaternion use half an angle?** In $$q\mathbf{p}q^{-1}$$, the two quaternion factors together produce the full physical rotation.

**Why can physics differ across devices?** Variable-sized time steps change integration error; a fixed simulation step keeps its cadence consistent.

**Should every vector be normalized?** Normalize orientation quaternions after updates, but not position or velocity: their magnitudes carry meaning.
