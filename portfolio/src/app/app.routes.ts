import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { About } from './component/about/about';
import { Project } from './component/project/project';
import { Contact } from './component/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About},
  { path: 'projects', component: Project },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
