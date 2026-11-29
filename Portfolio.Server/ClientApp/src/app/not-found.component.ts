import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({selector:'app-not-found',imports:[RouterLink],template:`<section class="section case-section"><div class="shell"><p class="eyebrow">404 / NOT FOUND</p><h1 class="case-title">This page doesn't exist<span class="accent">.</span></h1><p class="section-copy">The link may have changed. Let's get you back to the portfolio.</p><a routerLink="/" class="button primary">Back home →</a></div></section>`})
export class NotFoundComponent {}
