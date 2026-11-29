import { Component, HostListener, OnDestroy, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { profile } from './portfolio.data';
@Component({selector:'app-root',imports:[RouterLink,RouterOutlet],template:`
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress" [style.width.%]="progress()"></div>
<header class="header"><div class="shell nav">
  <a class="brand" routerLink="/" (click)="menu.set(false)"><span class="brand-mark">&lt;/&gt;</span><span>dheeraj<span class="accent">.dev</span></span></a>
  <button class="mobile-toggle icon-btn" type="button" (click)="toggleMenu()" [attr.aria-expanded]="menu()" aria-controls="navigation" aria-label="Toggle navigation">☰</button>
  <nav id="navigation" [class.open]="menu()" aria-label="Main navigation">
    @for (item of nav; track item.id) { <a [routerLink]="['/']" [fragment]="item.id" [class.active]="active() === item.id" (click)="menu.set(false)">{{item.label}}</a> }
  </nav>
  <div class="nav-actions"><button type="button" class="icon-btn" (click)="toggleTheme()" [attr.aria-label]="dark() ? 'Switch to light mode' : 'Switch to dark mode'" [attr.title]="dark() ? 'Light mode' : 'Dark mode'">{{dark() ? '☀' : '☾'}}</button><a class="button small secondary nav-resume" [href]="profile.resume" download>Resume <span aria-hidden="true">↓</span></a></div>
</div></header>
<main id="main"><router-outlet /></main>
<footer class="footer"><div class="shell footer-inner"><div><a class="brand" routerLink="/"><span class="brand-mark">&lt;/&gt;</span>dheeraj<span class="accent">.dev</span></a><p>Building practical digital solutions.</p></div><div class="footer-links"><a [routerLink]="['/']" fragment="projects">Projects</a><a [routerLink]="['/']" fragment="contact">Contact</a><a [href]="profile.resume" download>Resume</a><a [href]="'mailto:'+profile.email">Email</a></div><p class="copyright">© {{year}} Dheeraj M Katwe.</p></div></footer>
@if(progress() > 12) {<button class="back-top icon-btn" type="button" (click)="top()" aria-label="Back to top">↑</button>}
`})
export class AppComponent implements OnDestroy {
  profile=profile; year=new Date().getFullYear(); dark=signal(true); menu=signal(false); progress=signal(0); active=signal('home');
  nav=[{id:'home',label:'Home'},{id:'about',label:'About'},{id:'skills',label:'Skills'},{id:'projects',label:'Projects'},{id:'experience',label:'Experience'},{id:'education',label:'Education'},{id:'contact',label:'Contact'}];
  private router=inject(Router);
  private sub=this.router.events.subscribe(e=>{if(e instanceof NavigationEnd){this.menu.set(false); this.active.set(this.router.url.startsWith('/projects/')?'projects':'home');}});
  constructor(){try{this.dark.set(localStorage.getItem('portfolio-theme')!=='light');}catch{} this.applyTheme();}
  toggleMenu(){this.menu.update(v=>!v);}
  toggleTheme(){this.dark.update(v=>!v);this.applyTheme();try{localStorage.setItem('portfolio-theme',this.dark()?'dark':'light');}catch{}}
  applyTheme(){document.documentElement.dataset['theme']=this.dark()?'dark':'light';}
  @HostListener('window:scroll') onScroll(){const total=document.documentElement.scrollHeight-window.innerHeight;this.progress.set(total>0?Math.min(100,window.scrollY/total*100):0); if(this.router.url.startsWith('/projects/'))return;let current='home';for(const item of this.nav){const el=document.getElementById(item.id);if(el && el.getBoundingClientRect().top<=150)current=item.id;}this.active.set(current);}
  @HostListener('document:keydown.escape') close(){this.menu.set(false);}
  top(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  ngOnDestroy(){this.sub.unsubscribe();}
}
