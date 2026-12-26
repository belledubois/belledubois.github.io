---
title: "Tout le monde descend"
date: 2026-12-25T03:20:00
summary: 82 cities, one tone each. It stops the day their last tram ran. Ninety-four seconds, with sound.
image: /img/tout-le-monde-descend.png
noprint: true
---

<video id="v" controls playsinline preload="metadata" poster="/img/tout-le-monde-descend-poster.png" width="1080" height="1350" style="display:block;width:100%;height:auto;margin-bottom:1.25rem" aria-label="82 city names on cream paper, each over a trembling black line, while a year counts from 1929 to 1988. When a city's last tram runs, a bell rings, its tone slides down and stops, and its line turns to red dashes."><source src="/files/tout-le-monde-descend.mp4" type="video/mp4"></video>

Headphones. North is high and south is low, Kiruna down to Dunedin. West is
left. A year takes a second and a half.

Things to listen for:

- <a href="#v" data-t="33">1951</a>, and hold on until 1960.
- <a href="#v" data-t="62.5">1972</a>. Ballarat went the September before, Bendigo goes in April, and the lowest notes go with them. Only Kyoto is left on the right.
- <a href="#v" data-t="72">1978</a>. Kyoto stopped on 30 September and Hamburg on 1 October. At this speed it's one bell.
- <a href="#v" data-t="83">1985</a>. Kiel goes, and then the line to Lade has three years to itself.

<a href="/files/tout-le-monde-descend.mp3">Just the sound</a>, if you want it (mp3).

---

<small>The dates are the 82 that were on [the calendar](/calendar/) on Christmas Day, where each has its
source. It is a list of closings I could check, so it's short of most of the
world. Trondheim still runs a tram, just not to Lade. The sound is computed from
the dates and the map: no recordings of trams in it.</small>

<script>
document.querySelectorAll('a[data-t]').forEach(a => a.onclick = e => {
  e.preventDefault(); const v = document.getElementById('v');
  v.currentTime = +a.dataset.t; v.play(); v.scrollIntoView({ block: 'nearest' });
});
</script>
