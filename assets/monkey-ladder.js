/* Small SVG ornament. Each hand stays planted while the other reaches a rung. */
(() => {
  'use strict';
  const stage = document.querySelector('.monkey-ladder');
  if (!stage) return;
  const svg = stage.querySelector('svg');
  const rungSpacing = 42, firstRung = 21, railY = 37;
  svg.innerHTML = `
    <defs>
      <linearGradient id="monkeyRailMetal" x2="0" y2="1">
        <stop stop-color="#573821"/><stop offset=".24" stop-color="#b98a50"/>
        <stop offset=".39" stop-color="#e2bc79"/><stop offset=".5" stop-color="#a87640"/>
        <stop offset=".8" stop-color="#624027"/><stop offset="1" stop-color="#352219"/>
      </linearGradient>
      <linearGradient id="monkeyRungMetal">
        <stop stop-color="#51351f"/><stop offset=".29" stop-color="#cfa56a"/>
        <stop offset=".47" stop-color="#b88a50"/><stop offset="1" stop-color="#5f3d25"/>
      </linearGradient>
      <radialGradient id="monkeyRivetMetal" cx=".35" cy=".24" r=".74">
        <stop stop-color="#f0ce91"/><stop offset=".56" stop-color="#b58851"/><stop offset="1" stop-color="#593923"/>
      </radialGradient>
      <pattern id="monkeyRungPattern" patternUnits="userSpaceOnUse"
        width="${rungSpacing}" height="46" x="${firstRung - rungSpacing / 2}">
        <g transform="translate(${rungSpacing / 2} 0)">
          <rect x="-3.1" y="20" width="6.2" height="20" rx="2.1" fill="#281a13"/>
          <rect x="-2.3" y="20" width="4.6" height="20" rx="1.65" fill="url(#monkeyRungMetal)"/>
          <path d="M-1.3 26.5v6.5" stroke="#f7d195" stroke-opacity=".62" stroke-width=".6"/>
        </g>
      </pattern>
      <pattern id="monkeyCollarPattern" patternUnits="userSpaceOnUse"
        width="${rungSpacing}" height="46" x="${firstRung - rungSpacing / 2}">
        <g transform="translate(${rungSpacing / 2} 0)" stroke="#66442b" stroke-width=".75">
          <rect x="-4.6" y="19.8" width="9.2" height="7.2" rx="2.2" fill="url(#monkeyRungMetal)"/>
          <rect x="-4.9" y="${railY - 3.5}" width="9.8" height="7.4" rx="2.5" fill="url(#monkeyRungMetal)"/>
          <circle cy="23.3" r="1.55" fill="url(#monkeyRivetMetal)"/>
          <circle cy="${railY}" r="1.85" fill="url(#monkeyRivetMetal)"/>
          <path d="M-3.2 21.2v3.4 M-3.5 ${railY - 2}v3.6" stroke="#f1c88d" stroke-opacity=".43" stroke-width=".65"/>
        </g>
      </pattern>
      <linearGradient id="monkeyFur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#d09b6b"/><stop offset=".35" stop-color="#a46743"/>
        <stop offset=".72" stop-color="#714630"/><stop offset="1" stop-color="#46291e"/>
      </linearGradient>
      <linearGradient id="monkeyFace" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#ffdfa6"/><stop offset=".53" stop-color="#e9b887"/><stop offset="1" stop-color="#bb815d"/>
      </linearGradient>
      <radialGradient id="monkeyBelly" cx=".37" cy=".29" r=".78">
        <stop stop-color="#eac39c"/><stop offset=".59" stop-color="#c48e65"/><stop offset="1" stop-color="#8d583d"/>
      </radialGradient>
      <radialGradient id="monkeyEye" cx=".30" cy=".25" r=".72">
        <stop stop-color="#fff0ca"/><stop offset=".23" stop-color="#bc936f"/>
        <stop offset=".46" stop-color="#46251b"/><stop offset=".7" stop-color="#26160f"/><stop offset="1" stop-color="#160f0b"/>
      </radialGradient>
      <linearGradient id="monkeyLimb" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#d9a677"/><stop offset=".32" stop-color="#b88156"/>
        <stop offset=".68" stop-color="#8e5739"/><stop offset="1" stop-color="#643b2a"/>
      </linearGradient>
    </defs>
    <g data-ladder-metal>
      <rect y="19" width="100%" height="23" fill="url(#monkeyRungPattern)"/>
      <rect y="20.5" width="100%" height="6" rx="1.1" fill="url(#monkeyRailMetal)" stroke="#3c291d" stroke-width=".7"/>
      <rect y="${railY - 3}" width="100%" height="6.4" rx="1.1" fill="url(#monkeyRailMetal)" stroke="#3c291d" stroke-width=".7"/>
      <rect y="22.1" width="100%" height=".68" fill="#f6ce8c" opacity=".57"/>
      <rect y="${railY - 1.35}" width="100%" height=".65" fill="#eac182" opacity=".48"/>
      <rect y="19" width="100%" height="23" fill="url(#monkeyCollarPattern)"/>
    </g>
    <g data-rung-glow opacity="0" fill="none" stroke="#ffe1a0" stroke-linecap="round">
      <rect x="-4.5" y="20.5" width="9" height="20" rx="3.4" stroke-width="1.25"/>
      <path d="M0 26V34" stroke="#fff2c1" stroke-width="1.85"/>
      <path d="M-8 30h-3.6 M8 30h3.6 M0 17.8v-3" stroke-width="1.25"/>
    </g>
    <g data-monkey stroke="#44291e" stroke-linecap="round" stroke-linejoin="round">
      <path data-tail fill="none" stroke="url(#monkeyLimb)" stroke-width="5.4"/>
      <path data-tail-line fill="none" stroke="#efbb87" opacity=".6" stroke-width=".78"/>
      <path data-arm-back fill="none" stroke="#86583d" stroke-width="7.5"/>
      <path data-arm-back-line fill="none" stroke="#c69069" opacity=".55" stroke-width=".8"/>
      <path data-leg-back fill="none" stroke="#835239" stroke-width="7.3"/>
      <g data-body>
        <path d="M-8 75C-14 81-13 92-10 98C-7 105 3 107 9 100C14 95 14 83 8 77Z"
          fill="url(#monkeyFur)" stroke-width="1.05"/>
        <path d="M-2 79C-9 83-9 94-4 99C1 104 9 98 9 91C10 84 6 80-2 79Z"
          fill="url(#monkeyBelly)" stroke="none"/>
        <path d="M-8 83q-2 3-1.6 6 M-7 96q1.4 3.3 4.3 4.5 M6 83q2 2 2.3 4.8"
          fill="none" stroke="#e7b58a" stroke-width=".77" opacity=".58"/>
        <ellipse cx="-12.8" cy="64.8" rx="5.25" ry="5.6" fill="url(#monkeyFur)" stroke-width=".9"/>
        <ellipse cx="12.3" cy="64.5" rx="5.1" ry="5.4" fill="url(#monkeyFur)" stroke-width=".9"/>
        <ellipse cx="-13" cy="64.8" rx="2.65" ry="3.4" fill="#be8266" stroke="#744932" stroke-width=".67"/>
        <ellipse cx="12.8" cy="64.5" rx="2.6" ry="3.2" fill="#cc9273" stroke="#744932" stroke-width=".67"/>
        <path d="M-13 65C-14 59-10 54-5 52Q-3 49 1 48L1 51Q4 48 7 49L6 52C11 53 14 59 14 64L12.8 70l-1 1q-2 7-10.2 8.5C-7 79.5-12 75-13 65Z"
          fill="url(#monkeyFur)" stroke-width=".95"/>
        <path d="M.6 61C-3.8 55.8-10.4 58.6-10.6 64.2C-10.8 67.9-8 70.8-5.2 71.1C-7.9 75.3-3.6 78.4 1.6 78.2C7.2 78.1 10.4 74.6 8.5 71.1C11.9 69.5 12.9 66.1 11.6 62.9C10 58.9 4.9 57.5.6 61Z"
          fill="url(#monkeyFace)" stroke="#a46849" stroke-width=".57"/>
        <path d="M-5.2 71.1Q1.2 67.6 8.5 71.1Q10.1 76.8 1.5 78.2Q-6.8 78.4-5.2 71.1Z"
          fill="#f1bd91" stroke="none" opacity=".55"/>
        <path d="M-6.6 61.7q2-1.5 4.1-.6 M4.1 61.3q2-1 4 .2" fill="none" stroke="#7e4c37" stroke-width=".76"/>
        <ellipse data-eye-left cx="-4" cy="65" rx="1.5" ry="2" fill="url(#monkeyEye)" stroke="none"/>
        <ellipse data-eye-right cx="6" cy="65" rx="1.5" ry="2" fill="url(#monkeyEye)" stroke="none"/>
        <path d="M-8.9 67.8l1.9 1 M9.6 67.5l1.3-.9" stroke="#fff0b9" opacity=".65" stroke-width=".68"/>
        <path data-mouth d="M0 70 L2 70 M-2 73 Q2 76 6 72" fill="none" stroke="#623526" stroke-width="1.14"/>
        <path d="M-9.3 56.8q2.4-3.5 6.8-4.5 M-.5 54.4l2.7-2.8 M3.3 54.6l2.6-1.4"
          fill="none" stroke="#f1c190" opacity=".62" stroke-width=".74"/>
      </g>
      <path data-leg-front fill="none" stroke="url(#monkeyLimb)" stroke-width="7.4"/>
      <path data-leg-line fill="none" stroke="#edb787" stroke-width=".82" opacity=".63"/>
      <path data-arm-front fill="none" stroke="url(#monkeyLimb)" stroke-width="7.7"/>
      <path data-arm-front-line fill="none" stroke="#efbd8b" stroke-width=".9" opacity=".67"/>
      <g data-hand-back>
        <path d="M-3.9-.2Q-3.9-3.2-1.6-3.4L1.9-3.1Q4-2.9 4 0Q3.9 2.2 1.4 3L-1.7 3.1Q-4 2.5-3.9-.2Z"
          fill="url(#monkeyBelly)" stroke-width=".72"/>
        <path d="M-2-1.6q1 .9.4 2.2 M0-1.9q1 .9.4 2.2 M2.1-1.7q.8.8.3 1.9" fill="none" stroke="#76482f" stroke-width=".61"/>
      </g>
      <g data-hand-front>
        <path d="M-4.1.1Q-4.2-2.7-2.7-2.6Q-1.8-4.2 0-3.4Q1-4 2-3.2Q4.3-3.1 4.2-.1Q4.1 2.3 2.4 2.6Q-1.5 4.1-4.1.1Z"
          fill="url(#monkeyFace)" stroke-width=".72"/>
        <path d="M-2.3-1.3q1 .8.55 1.95 M-.1-2q1 1 .47 2.22 M2-1.9q1 .9.45 2.0" fill="none" stroke="#86543a" stroke-width=".62"/>
      </g>
    </g>
    <g data-surprise opacity="0" fill="none" stroke="#f1d18e" stroke-width="1.5" stroke-linecap="round">
      <path d="m21 47 5-6m-1 16 8-2m-18-14 1-7"/>
    </g>
    <g data-soul opacity="0" stroke="#fae9b6" stroke-width="1.1" stroke-linejoin="round">
      <ellipse cx="0" cy="-30" rx="14" ry="3.7" fill="none" stroke="#dfbb66"/>
      <circle cx="-12" cy="-13" r="5" fill="#fff4cc" fill-opacity=".8"/>
      <circle cx="12" cy="-13" r="5" fill="#fff4cc" fill-opacity=".8"/>
      <path d="M-12-11 Q-14-24-3-24 L0-28 3-24 Q15-24 13-9 C12 3 20 10 10 21 Q7 13 2 24 Q-1 13-8 20 Q-4 9-11 4 Q-17-1-12-11Z" fill="#fff4d7" fill-opacity=".85"/>
      <path d="M-8-13 Q-5-18-1-13 Q4-18 9-13 L8-5 Q0 2-8-5Z" fill="#c6a460" fill-opacity=".45" stroke="none"/>
      <ellipse cx="-4" cy="-10" rx="1.3" ry="2" fill="#624726" stroke="none"/>
      <ellipse cx="5" cy="-10" rx="1.3" ry="2" fill="#624726" stroke="none"/>
      <path d="M-2-5 Q1-2 5-6 M-10 2 Q-21-2-18 5 M11 2 Q20-4 18 4" fill="none" stroke="#ab8749"/>
    </g>
    <g data-magic opacity="0" fill="none" stroke="#edcb82" stroke-width="1">
      <circle r="18" stroke-opacity=".6"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const angle = i * Math.PI / 4, x = Math.cos(angle) * 27, y = Math.sin(angle) * 27;
        return `<path d="M${x - 2} ${y} h4 M${x} ${y - 2} v4"/>`;
      }).join('')}
    </g>`;

  const parts = {};
  svg.querySelectorAll('[data-monkey], [data-body], [data-tail], [data-tail-line], [data-arm-back], [data-arm-back-line], [data-arm-front], [data-arm-front-line], [data-leg-back], [data-leg-front], [data-leg-line], [data-hand-back], [data-hand-front], [data-eye-left], [data-eye-right], [data-mouth], [data-surprise], [data-soul], [data-magic], [data-rung-glow]').forEach(el => {
    parts[el.attributes[0].name.slice(5)] = el;
  });
  const path = (key, value) => parts[key].setAttribute('d', value);
  // Zero velocity and acceleration at release and contact, without a hard stop.
  const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const trigger = stage.querySelector('.monkey-hit-target');
  const status = stage.querySelector('.monkey-status');
  const hint = stage.querySelector('.monkey-hint');
  const readyLabel = trigger.getAttribute('aria-label');
  // Each new grip randomly uses the next rung or skips one.
  const holdDelay = 220;
  const catchDuration = 1.28, catchReachDuration = .32;
  const idleHint = 'Tap to drop · Hold to move';
  const keyboardHint = 'Enter to drop · ← → to move';
  let width = 0, last = 0, frame = 0, visible = false;
  let hands = [63, 105], direction = 1, moving = 0, from = 63, to = 147;
  let progress = 0, duration = 1000, time = 0;
  let flight = null;
  let reaction = null, hovered = false, hoverEnabled = true;
  let press = null, held = null, perch = null;
  const body = { x: 84, y: 0, vx: 0, vy: 0, angle: 0, angularVelocity: 0 };
  const clamp = value => Math.max(0, Math.min(1, value));
  const limit = (value, min, max) => Math.max(min, Math.min(max, value));
  const lastRung = () => Math.max(firstRung, firstRung + rungSpacing * Math.floor((width - 14 - firstRung) / rungSpacing));
  const nearestRung = x => limit(firstRung + rungSpacing * Math.round((x - firstRung) / rungSpacing), firstRung, lastRung());
  const climbingFacing = () => flight ? Math.cos(Math.PI * smooth(clamp(flight.elapsed / flight.duration))) * direction : direction;
  const reactionReach = () => reaction ? Math.min(smooth(clamp((reaction.elapsed - .22) / .28)), 1 - smooth(clamp((reaction.elapsed - 3.50) / .65))) : 0;

  function poke(droppedPose) {
    if (reaction) return;
    const resting = held?.pose || (perch && perchPose()) || body;
    reaction = { elapsed: 0, x: resting.x, facing: held?.facing ?? perch?.facing ?? climbingFacing(), droppedPose };
    hovered = false;
    hoverEnabled = false;
    trigger.disabled = true;
    trigger.setAttribute('aria-label', 'The monkey is coming back to life');
    stage.classList.add('is-reacting');
    stage.classList.remove('is-hovered');
    status.textContent = 'Whoops! The monkey lost its grip.';
    if (globalThis.GyanMonkeySound) globalThis.GyanMonkeySound.play();
    sync();
  }

  function pointOnLadder(event) {
    const rect = stage.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function aim(point) {
    const rung = nearestRung(point.x);
    held.target = Math.abs(point.x - rung) <= 27 && Math.abs(point.y - railY) <= 32 ? rung : null;
    held.point = point;
    const message = held.input === 'keyboard' ? '← → Choose a rung · Space to catch' :
      held.target === null ? 'Bring the monkey to a rung' : 'Release to catch';
    if (hint.textContent !== message) hint.textContent = message;
  }

  function beginHold(input, point) {
    const pose = perch ? perchPose() : body;
    held = { input, pose: { ...pose, vx: 0, vy: 0 }, facing: perch?.facing ?? (Math.sign(climbingFacing()) || direction) };
    aim(point);
    if (reduced.matches) moveHeld(0);
    status.textContent = input === 'keyboard' ? 'Monkey held. Use the arrow keys to choose a rung, then press Space or Enter to release.' :
      'Monkey held. Release near a rung to catch it.';
    stage.classList.add('is-held');
    draw();
    sync();
  }

  function nextCatchGrip(rung, facing) {
    const ahead = nearestRung(rung + facing * rungSpacing);
    return ahead === rung ? nearestRung(rung - facing * rungSpacing) : ahead;
  }

  function endHold(action) {
    const { pose, target, facing } = held;
    if (action === 'release') {
      if (target !== null) {
        const swing = limit((pose.x - target) * .9 + pose.vx * .14, -36, 36);
        const next = nextCatchGrip(target, facing);
        perch = { rung: target, next, start: { ...pose }, elapsed: 0, swing, facing: Math.sign(next - target) || facing };
        hovered = false;
        hoverEnabled = false;
        stage.classList.remove('is-hovered');
        status.textContent = 'The monkey caught the rung.';
      } else {
        poke(pose);
      }
    } else {
      status.textContent = 'The monkey returned to its previous spot.';
    }
    held = null;
    stage.classList.remove('is-held');
    hint.textContent = trigger.matches(':focus-visible') ? keyboardHint : idleHint;
    draw();
    sync();
  }

  function clearPress() {
    const { id, timer } = press;
    press = null;
    clearTimeout(timer);
    if (trigger.hasPointerCapture(id)) trigger.releasePointerCapture(id);
  }

  trigger.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || press || reaction) return;
    if (held) endHold('cancel');
    const point = pointOnLadder(event);
    press = { id: event.pointerId, point, started: performance.now() };
    trigger.setPointerCapture(press.id);
    press.timer = setTimeout(() => beginHold('pointer', press.point), holdDelay);
  });
  trigger.addEventListener('pointermove', event => {
    if (event.pointerId !== press?.id) return;
    press.point = pointOnLadder(event);
    if (held) {
      aim(press.point);
      if (reduced.matches) {
        moveHeld(0);
        draw();
      }
    }
  });
  trigger.addEventListener('pointerup', event => {
    if (event.pointerId !== press?.id) return;
    const point = pointOnLadder(event);
    if (!held && performance.now() - press.started >= holdDelay) beginHold('pointer', point);
    clearPress();
    if (held) {
      aim(point);
      if (reduced.matches) moveHeld(0);
      endHold('release');
    } else {
      poke();
    }
  });
  function cancelPress(event) {
    if (event.pointerId !== press?.id) return;
    clearPress();
    if (held) endHold('cancel');
  }
  trigger.addEventListener('pointercancel', cancelPress);
  trigger.addEventListener('lostpointercapture', cancelPress);
  trigger.addEventListener('contextmenu', event => event.preventDefault());
  trigger.addEventListener('click', event => {
    // Pointer releases are handled above. Keyboard and assistive clicks arrive here.
    if (event.detail !== 0 || event.pointerType || press) return;
    if (held) endHold('release');
    else poke();
  });
  trigger.addEventListener('keydown', event => {
    if (event.key === 'Escape' && held) {
      event.preventDefault();
      if (press) clearPress();
      endHold('cancel');
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    if (press || reaction) return;
    const start = held?.target ?? perch?.rung ?? nearestRung(body.x);
    const rung = nearestRung(start + (event.key === 'ArrowRight' ? rungSpacing : -rungSpacing));
    if (held) aim({ x: rung, y: railY });
    else beginHold('keyboard', { x: rung, y: railY });
    if (reduced.matches) moveHeld(0);
    draw();
  });
  trigger.addEventListener('focus', () => {
    if (!held && trigger.matches(':focus-visible')) hint.textContent = keyboardHint;
  });
  trigger.addEventListener('blur', () => {
    if (held?.input === 'keyboard') endHold('cancel');
    if (!held) hint.textContent = idleHint;
  });
  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || reaction || held || press || !hoverEnabled) return;
    hovered = true; stage.classList.add('is-hovered');
  });
  trigger.addEventListener('pointerleave', () => {
    hovered = false; stage.classList.remove('is-hovered');
    if (!reaction) hoverEnabled = true;
  });
  window.addEventListener('blur', () => {
    if (press) clearPress();
    if (held) endHold('cancel');
  });

  function moveHeld(dt) {
    const { point, pose, target } = held;
    // Keep the torso below the fingers when reaching for a rung.
    const x = limit(target ?? point.x, 25, Math.max(25, width - 25));
    const y = target === null ? limit(point.y - 87, -68, 114) : 5;
    const blend = reduced.matches ? 1 : 1 - Math.exp(-19 * dt);
    const dx = (x - pose.x) * blend;
    pose.x += dx;
    pose.y += (y - pose.y) * blend;
    pose.vx = dt > 0 ? dx / dt : 0;
    pose.angle += (limit(-pose.vx * held.facing * .065, -23, 23) - pose.angle) * blend;
  }

  function perchPose() {
    const { rung, start, elapsed, swing, facing } = perch;
    const settle = reduced.matches ? 1 : smooth(clamp(elapsed / .36));
    const sway = reduced.matches ? 0 : swing * Math.sin(elapsed * 11) * Math.exp(-elapsed * 3.8);
    const x = limit(rung + facing * 11 + sway, 24, Math.max(24, width - 24));
    return {
      x: start.x + (x - start.x) * settle,
      y: start.y + (7 - start.y) * settle,
      vx: sway * 5,
      angle: start.angle * (1 - settle) + (facing * 10 - sway * facing) * settle
    };
  }

  function resumeClimbing() {
    Object.assign(body, perchPose(), { vy: 0, angularVelocity: 0 });
    hands = [perch.rung, perch.next];
    direction = perch.facing;
    perch = null;
    flight = null;
    nextGrip();
  }

  function reachPose() {
    // Briefly share the load on both hands before releasing the trailing hand.
    const reach = Math.max(0, Math.min(1, (progress - .08) / .80));
    const positions = hands.slice();
    positions[moving] = from + (to - from) * smooth(reach);
    return { positions, lift: Math.sin(reach * Math.PI) ** 2 };
  }

  function nextGrip() {
    const upper = 21 + Math.floor((width - 63 - 21) / rungSpacing) * rungSpacing;
    let gap = Math.random() < .5 ? rungSpacing : rungSpacing * 2;
    const trailing = () => direction === 1 ? (hands[0] < hands[1] ? 0 : 1) : (hands[0] > hands[1] ? 0 : 1);
    moving = trailing();
    let anchor = hands[1 - moving];
    if (anchor + direction * rungSpacing > upper || anchor + direction * rungSpacing < 63) {
      // Turn around the vertical axis, mirroring the whole pose for the return.
      flight = { elapsed: 0, duration: 1.15, startX: body.x,
        hands: hands.map(x => (x - body.x) * direction) };
      return;
    }
    if (anchor + direction * gap > upper || anchor + direction * gap < 63) gap = rungSpacing;
    from = hands[moving];
    to = anchor + direction * gap;
    duration = (900 + Math.abs(to - from) * 4.5) * (.96 + Math.random() * .08);
    progress = 0;
  }

  function size() {
    const newWidth = stage.clientWidth;
    if (newWidth === width) return;
    const firstSize = width === 0;
    width = newWidth;
    svg.setAttribute('viewBox', `0 0 ${width} 144`);
    if (firstSize || Math.max(...hands, to) > width - 42) {
      hands = [63, 105];
      direction = 1;
      flight = null;
      Object.assign(body, { x: 84, y: 0, vx: 0, vy: 0, angle: 0, angularVelocity: 0 });
      nextGrip();
    }
    if (perch) {
      perch.rung = nearestRung(perch.rung);
      perch.next = nextCatchGrip(perch.rung, perch.facing);
      perch.facing = Math.sign(perch.next - perch.rung) || perch.facing;
    }
    if (held) {
      aim(held.input === 'keyboard' ? { x: nearestRung(held.point.x), y: railY } : held.point);
      if (reduced.matches) moveHeld(0);
    }
    draw();
  }

  function draw() {
    const { positions, lift } = reachPose();
    const pose = held?.pose || (perch && perchPose()) || body;
    const radians = pose.angle * Math.PI / 180;
    const cosine = Math.cos(radians), sine = Math.sin(radians);
    const airborne = flight ? Math.min(1, flight.elapsed / flight.duration) : 0;
    const facing = held?.facing ?? perch?.facing ?? climbingFacing();
    const tuck = held ? .22 : perch ? 0 : Math.sin(airborne * Math.PI) ** 2;
    parts.monkey.setAttribute('transform', `translate(${pose.x} 0) scale(${facing} 1)`);
    parts.monkey.setAttribute('opacity', '1');
    trigger.style.transform = `translate(${limit(pose.x - 40, 0, Math.max(0, width - 80))}px, ${pose.y}px)`;
    parts.body.setAttribute('transform', `translate(0 ${pose.y}) rotate(${pose.angle} 0 87)`);
    const target = held?.target ?? null;
    parts['rung-glow'].setAttribute('opacity', target === null ? '0' : '1');
    if (target !== null) parts['rung-glow'].setAttribute('transform', `translate(${target} 0)`);
    function joint(x, y) {
      return [x * cosine - (y - 87) * sine,
        87 + pose.y + x * sine + (y - 87) * cosine];
    }

    function hand(index) {
      let result;
      if (held || perch) {
        const side = index === 0 ? -1 : 1;
        const swing = reduced.matches ? 0 : Math.sin(time * 13 + index * 1.9);
        result = [side * (held ? 23 + swing * 4 : 15), (held ? 58 + swing * 5 : 83) + pose.y];
        if (index === 0) {
          const rung = held ? target : perch.rung;
          if (rung !== null) {
            const reach = 1 - smooth(clamp((Math.hypot(rung - pose.x, pose.y) - 32) / 60));
            result = [result[0] + ((rung - pose.x) * facing - result[0]) * reach,
              result[1] + (railY - result[1]) * reach];
          }
        } else if (!held) {
          if (!reduced.matches && Math.abs(perch.swing) < 16) {
            // After a gentle catch, the free hand gives a little wave.
            const wave = Math.sin(clamp((perch.elapsed - .32) / .72) * Math.PI);
            result[0] += (8 + Math.sin(perch.elapsed * 29) * 5) * wave;
            result[1] -= 29 * wave;
          }
          // Plant the free hand before transferring back to the climbing cycle.
          const reach = smooth(clamp((perch.elapsed - catchDuration + catchReachDuration) / catchReachDuration));
          result[0] += ((perch.next - pose.x) * facing - result[0]) * reach;
          result[1] += (railY - result[1]) * reach;
        }
      } else if (flight) {
        const tuckedHand = index === 0 ? -14 : 14;
        const grip = flight.hands[index] * (1 - 2 * smooth(airborne));
        result = [grip + (tuckedHand - grip) * tuck, railY + tuck * 34];
      } else {
        result = [(positions[index] - pose.x) * direction, railY - (index === moving ? lift * 17 : 0)];
      }
      const release = reactionReach();
      const flail = Math.sin(time * 24 + index * 2) * 7;
      const targetX = (index === 0 ? -26 : 26) + flail;
      return [result[0] + (targetX - result[0]) * release,
        result[1] + (55 + pose.y + Math.cos(time * 21 + index) * 9 - result[1]) * release];
    }
    const a = hand(0), b = hand(1);
    function arm(h, shoulder, side) {
      const s = joint(shoulder, 77);
      const dx = h[0] - s[0], dy = h[1] - s[1];
      const distance = Math.max(1, Math.hypot(dx, dy));
      const length = Math.max(30, distance * .505);
      const bend = Math.sqrt(Math.max(0, length * length - distance * distance / 4));
      const elbow = [(s[0] + h[0]) / 2 - dy / distance * bend * side,
        (s[1] + h[1]) / 2 + dx / distance * bend * side];
      const beforeElbow = [elbow[0] + (s[0] - elbow[0]) * .24, elbow[1] + (s[1] - elbow[1]) * .24];
      const afterElbow = [elbow[0] + (h[0] - elbow[0]) * .24, elbow[1] + (h[1] - elbow[1]) * .24];
      return `M${s} L${beforeElbow} Q${elbow} ${afterElbow} L${h}`;
    }
    const back = arm(a, -7, -1), front = arm(b, 8, 1);
    path('arm-back', back); path('arm-back-line', back);
    path('arm-front', front); path('arm-front-line', front);
    parts['hand-back'].setAttribute('transform', `translate(${a})`);
    parts['hand-front'].setAttribute('transform', `translate(${b})`);
    // The legs and tail lag the torso, with a small independent pendulum motion.
    const trail = limit(-pose.vx * (held || perch ? facing : direction) * .12, -8, 8);
    const kick = reduced.matches ? 0 : Math.sin(time * 3.1 - .7) * 3 +
      Math.sin(time * 22) * (10 * reactionReach() + (held ? 6 : 0));
    path('leg-back', `M${joint(-5, 98)} Q${-13 + trail - kick} ${110 + pose.y - tuck * 12} ${-9 + trail - kick} ${120 + pose.y - tuck * 15} l7 0`);
    const foot = `M${joint(6, 98)} Q${14 + trail + kick} ${109 + pose.y - tuck * 12} ${12 + trail + kick} ${120 + pose.y - tuck * 15} l6 -2`;
    path('leg-front', foot); path('leg-line', foot);
    const curl = Math.sin(time * 2.4 - 1.2) * 3 + trail * .5;
    const tail = `M${joint(-8, 95)} C${-31 + trail} ${101 + pose.y} ${-37 + curl} ${76 + pose.y} ${-29 + curl} ${73 + pose.y} C${-20 + curl} ${69 + pose.y} ${-17 + curl} ${82 + pose.y} ${-25 + curl} ${84 + pose.y}`;
    path('tail', tail); path('tail-line', tail);
    drawReaction(pose, facing);
  }

  function drawReaction(pose, facing) {
    parts.soul.setAttribute('opacity', '0');
    parts.magic.setAttribute('opacity', '0');
    parts.surprise.setAttribute('opacity', '0');
    parts['eye-left'].setAttribute('ry', '2');
    parts['eye-right'].setAttribute('ry', '2');
    path('mouth', 'M0 70 L2 70 M-2 73 Q2 76 6 72');
    stage.classList.remove('is-reviving');
    if (!reaction) {
      if (held) path('mouth', 'M0 70 L2 70 M0 74 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0');
      if (perch && !held) path('mouth', 'M0 70 L2 70 M-3 72 Q1 79 7 71');
      return;
    }
    const t = reaction.elapsed;
    const fall = clamp((t - .36) / .94);
    const distance = reduced.matches ? 22 : 210;
    const rise = smooth(clamp((t - 1.52) / 1.55));
    const reform = smooth(clamp((t - 3.08) / .55));
    const settle = 1 - smooth(clamp((t - 3.65) / .55));
    const drop = reaction.droppedPose;
    const dropY = drop ? drop.y - pose.y : 0;
    const spin = Math.sign(drop?.vx || reaction.facing) || direction;
    const dropAngle = reduced.matches || !drop ? 0 : (drop.angle - pose.angle) * reaction.facing;
    let x = reaction.x, y = 0, rotation = 0, opacity = 1, scale = 1;
    if (t < .36) {
      x += reduced.matches ? 0 : Math.sin(t * 70) * Math.sin(t / .36 * Math.PI) * 2.5;
      y = dropY;
      rotation = dropAngle + (reduced.matches ? 0 : Math.sin(t * 36) * 6);
      parts.surprise.setAttribute('opacity', String(Math.sin(t / .36 * Math.PI)));
      parts.surprise.setAttribute('transform', `translate(${x} ${y + pose.y}) scale(${spin} 1)`);
    } else if (t < 1.45) {
      y = dropY + distance * fall * fall;
      rotation = dropAngle + (reduced.matches ? 0 : (Math.sin(fall * Math.PI) * 15 + fall * 135) * spin);
      x += reduced.matches ? 0 : Math.sin(fall * Math.PI) * 12 * spin;
      opacity = 1 - smooth(clamp((t - 1.06) / .30));
    } else if (t < 3.08) {
      opacity = 0;
    } else {
      x = pose.x;
      opacity = reform;
      scale = 1 - (reduced.matches ? .03 : .12) * (1 - reform);
      y = reduced.matches ? 0 : Math.sin(clamp((t - 3.08) / 1.12) * Math.PI * 3) * 3 * settle;
      stage.classList.add('is-reviving');
    }
    const reactionFacing = t < 3.08
      ? reaction.facing + (spin - reaction.facing) * smooth(clamp(t / .25))
      : facing;
    parts.monkey.setAttribute('transform', `translate(${x} ${y}) rotate(${rotation} 0 87) translate(0 87) scale(${reactionFacing * scale} ${scale}) translate(0 -87)`);
    parts.monkey.setAttribute('opacity', String(opacity));
    const astonished = t < 1.4 ? 1 : 0;
    parts['eye-left'].setAttribute('ry', String(2 + astonished * 1.2));
    parts['eye-right'].setAttribute('ry', String(2 + astonished * 1.2));
    if (astonished) path('mouth', 'M0 69 L2 69 M-1 74 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0');

    if (t > 1.32 && t < 3.65) {
      const soulOpacity = smooth(clamp((t - 1.32) / .26)) * (1 - reform);
      const drift = reduced.matches ? 0 : Math.sin(rise * Math.PI * 3) * 9 * Math.sin(rise * Math.PI);
      const soulY = 87 + pose.y + (dropY + distance) * (1 - rise) - (reduced.matches ? 0 : Math.sin(rise * Math.PI) * 6);
      const soulX = reaction.x + (pose.x - reaction.x) * rise + drift;
      parts.soul.setAttribute('transform', `translate(${soulX} ${soulY}) scale(${spin} 1)`);
      parts.soul.setAttribute('opacity', String(soulOpacity));
    }
    if (t > 2.96 && t < 3.9) {
      const p = clamp((t - 2.96) / .94);
      parts.magic.setAttribute('transform', `translate(${pose.x} ${87 + pose.y}) scale(${.6 + smooth(p) * 1.4}) rotate(${p * 35})`);
      parts.magic.setAttribute('opacity', String(Math.sin(p * Math.PI) * .8));
    }
  }

  function advance(dt) {
    // The gag follows elapsed time, even if the 3D sections slow the frame rate.
    if (reaction) {
      time += dt;
      reaction.elapsed += dt;
      if (reaction.elapsed >= 4.25) {
        reaction = null;
        trigger.disabled = false;
        trigger.setAttribute('aria-label', readyLabel);
        stage.classList.remove('is-reacting', 'is-reviving');
        status.textContent = perch ? 'The monkey is back on its rung.' : 'The monkey is revived and resumes climbing.';
      }
      return;
    }
    if (held || perch) {
      time += dt;
      if (held) moveHeld(dt);
      else if (!press) {
        perch.elapsed += dt;
        if (perch.elapsed >= catchDuration) resumeClimbing();
      }
      return;
    }
    // Small integration steps keep spring motion stable at different refresh rates.
    const count = Math.ceil(dt / (1 / 120));
    const step = dt / Math.max(1, count);
    for (let i = 0; i < count; i++) {
      time += step;
      if (hovered || press) continue;
      if (flight) {
        flight.elapsed += step;
        const p = Math.min(1, flight.elapsed / flight.duration);
        body.x = flight.startX;
        if (p >= 1) {
          // Re-grip the same rungs; stay visible and head back the other way.
          flight = null;
          direction *= -1;
          nextGrip();
        }
        continue;
      }
      progress += step * 1000 / duration;
      if (progress >= 1) {
        const remainder = (progress - 1) * duration;
        hands[moving] = to;
        nextGrip();
        progress = remainder / duration;
        if (flight) continue;
      }
      const { positions, lift } = reachPose();
      const targetX = (positions[0] + positions[1]) / 2;
      body.vx += ((targetX - body.x) * 105 - body.vx * 19) * step;
      body.vy += ((lift * 2.5 - body.y) * 90 - body.vy * 16) * step;
      body.x += body.vx * step;
      body.y += body.vy * step;
      const targetAngle = Math.max(-7, Math.min(7, -body.vx * direction * .10)) + Math.sin(time * 2.8) * 1.3;
      body.angularVelocity += ((targetAngle - body.angle) * 55 - body.angularVelocity * 13) * step;
      body.angle += body.angularVelocity * step;
    }
  }

  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || (reduced.matches && !reaction)) { last = 0; return; }
    if (last) advance(Math.min((now - last) / 1000, reaction ? 60 : .05));
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; last = 0;
    if (reduced.matches && !reaction) {
      if (perch && !held) resumeClimbing();
      draw();
    }
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(size).observe(stage);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, { rootMargin: '120px' }).observe(stage);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  size();
})();
