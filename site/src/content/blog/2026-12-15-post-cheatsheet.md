---
title: "Post cheatsheet"
description: "Every formatting feature a post can use. Draft: shows only in npm run dev."
date: 2026-12-15
tags: [meta]
draft: true
---

A paragraph with `inline code`, a [link](https://github.com/jgeating/humble-hustle), and math inline: the motor constant $K_m = \tau / \sqrt{P}$.

Display math, one per line:

$$
\mathrm{FoM} = \frac{\tau}{r\sqrt{p \cdot m}} = \frac{K_m}{r\sqrt{m}}
$$

## A heading

| Actuator | Peak torque (N·m) | Mass (g) | Dissipated at peak (W) |
|---|---|---|---|
| Example A | 12.0 | 480 | 95 |
| Example B | 30.0 | 1150 | 140 |

```python
def km(torque_nm, watts):
    return torque_nm / watts ** 0.5
```

> A quoted aside.

<details><summary>Derivation</summary>

Collapsed working goes here.

</details>

Images sit next to the post: `![alt](./figure.png)`.
