import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Landing } from './components/landing/landing';
import { Posts } from './components/posts/posts';

const routes: Routes = [
  { path: '', component: Landing, pathMatch: 'full' },
  { path: 'posts', component: Posts }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }