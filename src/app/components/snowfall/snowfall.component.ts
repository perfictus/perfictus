import { Component, ElementRef, NgZone, OnDestroy, PLATFORM_ID, ViewChild, afterNextRender, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SNOW } from '../../data/site-content';

interface Flake {
  x: number; y: number;          // position (CSS px)
  r: number;                     // radius
  vy: number;                    // fall speed (px per frame at 60fps)
  sway: number; swaySpeed: number; phase: number;
  rot: number; spin: number;     // crystals rotate slowly
  alpha: number;
  crystal: boolean;              // true = six-armed snowflake, false = soft snow dot
}

// Gentle falling snow and snowflakes over the whole site during the holiday season (see SNOW).
// Drawn on one canvas that ignores clicks; off for visitors who prefer reduced motion,
// paused while the tab is hidden, and never runs while pages are pre-rendered.
@Component({
  selector: 'app-snowfall',
  template: `<canvas #canvas class="pf-snow" aria-hidden="true"></canvas>`,
  styles: `
    .pf-snow {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 997;
    }
  `,
})
export class SnowfallComponent implements OnDestroy {
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;

  private zone = inject(NgZone);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private flakes: Flake[] = [];
  private frame = 0;
  private w = 0;
  private h = 0;
  private last = 0;
  private stop: () => void = () => {};

  constructor() {
    afterNextRender(() => {
      if (!this.isBrowser || !inSeason() || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.canvas.nativeElement.remove();
        return;
      }
      // run outside Angular so 60 frames a second don't trigger change detection
      this.zone.runOutsideAngular(() => this.start());
    });
  }

  ngOnDestroy() {
    this.stop();
  }

  private start() {
    const canvas = this.canvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      canvas.width = this.w * dpr;
      canvas.height = this.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // fewer flakes on small screens: roughly one per 16,000 px², capped
      const target = Math.min(SNOW.maxFlakes, Math.round((this.w * this.h) / 16000));
      while (this.flakes.length < target) this.flakes.push(this.makeFlake(true));
      this.flakes.length = target;
    };

    const tick = (now: number) => {
      // frame-rate independent movement (1 = one 60fps frame), capped after tab switches
      const dt = this.last ? Math.min((now - this.last) / 16.67, 3) : 1;
      this.last = now;
      ctx.clearRect(0, 0, this.w, this.h);
      for (const f of this.flakes) {
        f.phase += f.swaySpeed * dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.sway * dt;
        f.rot += f.spin * dt;
        if (f.y - f.r > this.h || f.x < -20 || f.x > this.w + 20) Object.assign(f, this.makeFlake(false));
        this.draw(ctx, f);
      }
      this.frame = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(this.frame);
      if (!document.hidden) { this.last = 0; this.frame = requestAnimationFrame(tick); }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    this.frame = requestAnimationFrame(tick);

    this.stop = () => {
      cancelAnimationFrame(this.frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }

  // anywhere on screen when the page opens (so it is already snowing), then from just above the top
  private makeFlake(anywhere: boolean): Flake {
    const crystal = Math.random() < 0.28;
    const r = crystal ? 2.5 + Math.random() * 3 : 0.8 + Math.random() * 1.6;
    return {
      x: Math.random() * this.w,
      y: anywhere ? Math.random() * this.h : -r - Math.random() * 40,
      r,
      vy: crystal ? 0.45 + Math.random() * 0.6 : 0.6 + Math.random() * 1.1,
      sway: 0.25 + Math.random() * 0.5,
      swaySpeed: 0.008 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.02,
      alpha: crystal ? 0.55 + Math.random() * 0.35 : 0.45 + Math.random() * 0.5,
      crystal,
    };
  }

  private draw(ctx: CanvasRenderingContext2D, f: Flake) {
    ctx.globalAlpha = f.alpha;
    if (!f.crystal) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    // six-armed snowflake with small side branches
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1, f.r / 6);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -f.r);
      ctx.moveTo(0, -f.r * 0.55);
      ctx.lineTo(-f.r * 0.28, -f.r * 0.78);
      ctx.moveTo(0, -f.r * 0.55);
      ctx.lineTo(f.r * 0.28, -f.r * 0.78);
      ctx.rotate(Math.PI / 3);
    }
    ctx.stroke();
    ctx.restore();
  }
}

// true between SNOW.from and SNOW.to (month-day, wrapping over New Year), in the visitor's local date
function inSeason(): boolean {
  if (!SNOW.enabled) return false;
  const d = new Date();
  const today = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return SNOW.from <= SNOW.to ? today >= SNOW.from && today <= SNOW.to : today >= SNOW.from || today <= SNOW.to;
}
