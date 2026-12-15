# Design notes: example 12 V indicator

What each part of the circuit must do. Reviewers read this after their own calculations, so it states
intentions, not values or pin numbers.

- **Input (J1).** A 12 V adapter plugs in. Pad 1 is positive. Worst case on the input is 16 V.
- **Protection (F1, D1).** F1 limits current if something downstream shorts. D1 clamps spikes and must not
  conduct at normal input voltage.
- **Bulk capacitor (C1).** Holds the rail steady and must survive anything D1 lets through.
- **Indicator (R1, D2).** The LED shows power is present. It must stay within its current rating at the worst-case
  input, and the resistor within its power rating.
