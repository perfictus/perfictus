import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { inject } from '@angular/core';

// A YouTube video that loads only when the visitor presses play: until then it is a
// thumbnail and a button, so the page stays fast and YouTube gets nothing. It then plays
// from youtube-nocookie.com (YouTube's privacy-enhanced mode). See the Cookie Policy.
@Component({
  selector: 'app-video',
  template: `
    <div class="pf-video">
      @if (src) {
        <iframe [src]="src" [title]="title" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      } @else {
        <button type="button" class="pf-video-play" (click)="play()" [attr.aria-label]="'Play video: ' + title">
          <img [src]="'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'" [alt]="title" width="480" height="360" loading="lazy" decoding="async">
          <span class="pf-video-icon"><i class="fa-solid fa-play"></i></span>
        </button>
      }
    </div>
  `,
})
export class VideoComponent {
  @Input({ required: true }) id = '';
  @Input() title = '';
  private sanitizer = inject(DomSanitizer);
  src: SafeResourceUrl | null = null;

  play() {
    this.src = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(this.id)}?autoplay=1&rel=0`);
  }
}
