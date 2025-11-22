# 🚀 Mars Rover Return Path Problem

This project focuses on determining the **return path** of a Mars Rover based on
a sequence of movement commands.

The rover receives a path consisting of the characters:

- **R** → Rotate 90° Right
- **L** → Rotate 90° Left
- **M** → Move forward 1 unit in the direction the rover is currently facing

The challenge is to compute the **exact sequence of commands required to return
the rover to its starting position and original orientation**, given an initial
path.

---

## 📌 Problem Description

When the rover completes its mission, it must retrace its journey and return to
the base station.\
However, the return sequence **cannot simply be the reverse of the initial
input**; each command must be transformed based on its effect on the rover's
orientation and position.

The rules for generating a correct return path are:

- The return path must be created by **reading the original command string in
  reverse order**.
- Turns must be **inverted** (Left ↔ Right).
- Forward movement must be converted into an equivalent command sequence that
  moves the rover **one unit backward** while preserving final orientation.

The goal is to produce a string that correctly represents the rover’s **full
return journey**, ensuring:

- It arrives at the exact starting coordinates.
- It finishes facing the same direction it originally started with.

---

## 🎯 Objective

Given an input command sequence (for example: `RMLM`), generate a valid return
path that:

- Reverses each original command’s effect
- Maintains correct orientation logic
- Safely returns the rover to the starting point

---

## 🧪 Conceptual Example

If the rover receives: RMLM

Your task is to compute a return path that accurately undoes these movements and
rotations.

---

## 📦 Expected Output

A string representing the rover’s complete return journey based on reversed and
transformed commands.

No map, coordinates, or obstacles are involved — the problem focuses purely on
**movement inversion and command transformation**.
