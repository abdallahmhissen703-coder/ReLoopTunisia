
import { Component } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  constructor(
    private router: Router,
    private viewportScroller: ViewportScroller
  ) {}

  goToSection(sectionId: string, event: Event): void {
    event.preventDefault();

    if (this.router.url.split('#')[0] !== '/') {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          this.viewportScroller.scrollToAnchor(sectionId);
        }, 150);
      });
    } else {
      this.viewportScroller.scrollToAnchor(sectionId);
    }
  }
}
