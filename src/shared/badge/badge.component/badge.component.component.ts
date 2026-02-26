import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `<span class="badge">{{ text }}</span>`,
  styleUrls: ['./badge.component.component.css']
})
export class BadgeComponent {
  @Input() text!: string;
}

