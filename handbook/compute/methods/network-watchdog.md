---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - home-network log study and watchdog replay, 2026-11-27 to 2026-12-14 (per-minute router status log, 12 days)
---

# Network watchdog

**Use it when:** remote runs, file sync or agent sessions keep dropping and you suspect the router or Wi-Fi, or you want a smart plug to power-cycle a router that hangs.
**Result you get:** a per-minute log that tells Wi-Fi, router and internet faults apart, an alert when the network is bad, and (optionally) an automatic router restart.

Why this method: a failing consumer router kept answering ping while its own status page failed 1-5 min at a time, worked for about a minute, then failed again: 20-90 % of checks per hour, never one solid outage. A ping test never fired, and an "N failures in a row" rule reset on every good minute.

## Steps

1. **Log once a minute** from an always-on machine (launchd / systemd timer / cron), one CSV row per run. Only log when the gateway's IP and MAC are the expected router's, so a laptop on other networks writes nothing.
2. **Test HTTP, not ping.** Fetch the router's own status page (most mesh units serve one; it often carries uptime, which shows reboots) with a short timeout; record OK / fail and the time taken. Treat a slow answer (e.g. > 3 s, normal ~1 s) as a fail.
3. **Log WAN timing beside the LAN check** so a "slow" report can be placed:
   - router DNS lookup time (`dig @<router> <name>`, normally tens of ms)
   - a tiny HTTP 204 endpoint (connect time, total time, code)
   - every 15 min, a ~2 MB download in Mbps; slow start limits it, so read it as a trend, not a speed test
   - the machine's own Wi-Fi link rate, and the byte counters of any heavy tunnel (e.g. a VPN carrying run results) so big transfers line up with bad spells
   Router page bad + WAN bad = router; router page fine + WAN bad = ISP; low link rate with both fine = Wi-Fi.
4. **Trip on a fraction of recent checks:** keep the last 10 results; alert (or act) when ≥ 5 have failed. Clear when the window is back under the threshold; send one "back to normal" note.
5. **Alert, don't spam:** a desktop notification on trip, repeated every 30 min while it lasts; append each outage (start, end, failure fraction) to an alerts CSV.
6. **Optional auto-restart:** put the router on a smart plug that runs its own script (e.g. a Shelly Gen4) so it still works when the network is down. Each minute check the router page plus two internet sites; when 5 of the last 10 fail, cut power for 15 s. Back off: restarts ≥ 60 min apart, doubling after each restart up to 8 h. Set the plug to restore power after its own power loss, and add a nightly restart at a quiet hour.
7. **Replay before you trust it:** run the trip rule over the logged CSV and count which past bad spells it caught, how fast, and any false trips.

## Check it worked

- The replay catches every logged spell (ours: all six, 1-18 min after onset) with no trips on healthy days.
- During a spell the log shows the page failure fraction climbing while ping stays up.
- Router uptime in the log resets exactly when the plug or a person restarted it.

## Known limits

- Many consumer routers have no local restart API (restart only through a cloud app), so the plug is the only remote reset.
- A router whose good spells keep getting shorter (days, then hours) is failing; the watchdog buys time, a new router is the fix.
- The script never handles Wi-Fi or account passwords: the person joins the plug to the network in its own app.
