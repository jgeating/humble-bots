---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources:
  - power-management board kill path review, 2026-12-15 to 2026-12-16 (blind critic)
  - connector mis-plug finding, 2026-11-14
  - "../../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md"
---

# Safety circuits

**Use it when:** designing or changing a kill path, e-stop, enable chain or radio failsafe.
**Result you get:** a cut that stops the machine safely, survives mis-plugs and noise, and has been re-checked after every fix.

## Steps

1. **Software stop is the first layer, hardware cut the last.** The hardware path needs no MCU to decide.
2. **Receiver failsafe = no pulses.** Configure the radio receiver to stop sending PWM on loss of link, and design the decoder so missing pulses mean STOP; never a "hold last" or a fixed failsafe position.
3. **Filter the decoder against spikes.** A 2 µs spike must not read as RUN (or as a valid pulse).
4. **A power cut needs a regen clamp.** Cutting the pack while motors spin pumps regen into an open bus; clamp it (brake resistor / TVS on the bus) or a drive dies.
5. **Keep an always-on feed for the receiver and control board.** If the cut takes them down too, nothing can command the re-enable: deadlock.
6. **Know what the cut does to motion.** A cut leaves axes limp and coasting; decide whether that is safe at speed.
7. **Mis-plug table.** For every connector that fits more than one port, list what each wrong plug does to the safety inputs (a sensor plug in the e-stop port read RUN). Place GND between power and the e-stop pin ([pin ordering](../../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md)).
8. **Analyse every switch state**, open as high impedance, not 0 V; solve the enable nets across all states ([methodology](../../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md)).
9. **Every fix goes back to a fresh blind critic.** The author's own tests passed a decoder a spike could trip; the critic found it, then a second blocker in the fix.

## Check it worked

- Bench test: unplug the receiver, kill its transmitter, inject a short pulse: each gives STOP.
- Cut power with motors spinning at test speed: bus voltage stays under the drives' rating.
- Critic signs off the final revision, not an earlier one.

## Known limits

- The bench tests above are necessary, not sufficient; the critic's review covers states you did not test.
