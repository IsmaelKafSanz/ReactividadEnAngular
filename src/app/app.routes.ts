import { Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';
import { ChildComponent } from './components/child/child.component';

export const routes: Routes = [
  {
    path: 'main',
    component: MainComponent
  },
  {
    path: 'hijo',
    component: ChildComponent
  },
  {
    path: '',
    redirectTo: 'main',
    pathMatch: 'full'
  }
];