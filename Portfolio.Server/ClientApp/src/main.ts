import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { AppComponent } from './app/app.component';
import { HomeComponent } from './app/home.component';
bootstrapApplication(AppComponent, { providers: [provideRouter([
  { path: '', component: HomeComponent },
  { path: 'projects/:slug', loadComponent: () => import('./app/project.component').then(m => m.ProjectComponent) },
  { path: '**', loadComponent: () => import('./app/not-found.component').then(m => m.NotFoundComponent) }
], withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }))] }).catch(console.error);
