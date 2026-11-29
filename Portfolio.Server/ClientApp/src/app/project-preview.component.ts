import { Component, input, signal } from '@angular/core';
import { Project } from './portfolio.data';
@Component({selector:'app-project-preview',template:`
@if(project().screenshot && !imageFailed()){<img class="project-image" [src]="project().screenshot" [alt]="project().title + ' screenshot'" loading="lazy" (error)="imageFailed.set(true)">} @else {
<div class="mockup" aria-hidden="true"><div class="mock-window"><span></span><span></span><span></span><small>{{project().slug === 'farmhouse-booking' ? 'Booking workspace' : 'Payment workspace'}}</small></div><div class="mock-content"><aside><div class="mock-brand">{{project().slug === 'farmhouse-booking' ? 'FH' : 'PD'}}</div><i></i><i></i><i></i><i></i></aside><div class="mock-main">
@if(project().slug==='farmhouse-booking'){
<div class="mock-title">Reservation calendar <small>Overview</small></div><div class="mock-metrics"><div>Bookings <b>—</b></div><div>Payments <b>—</b></div><div>Balance <b>—</b></div></div><div class="mock-calendar">@for(day of days;track $index){<span [class.selected]="$index===10 || $index===16 || $index===24">{{day}}</span>}</div>
} @else {<div class="mock-title">Daily collections <small>Realtime</small></div><div class="mock-search">⌕ Search customer</div><div class="mock-table"><div><span>Payment ID</span><span>Amount</span><span>Verified</span></div>@for(row of rows;track row){<div><span>Entry {{row}}</span><span>—</span><span class="accent">✓</span></div>}</div>}
</div></div></div><div class="preview-caption">Conceptual interface · illustrative data only</div>}
`})
export class ProjectPreviewComponent {project=input.required<Project>();imageFailed=signal(false);days=Array.from({length:28},(_,i)=>i+1);rows=[1,2,3,4];}
