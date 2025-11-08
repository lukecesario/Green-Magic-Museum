import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { PostComponent } from './components/post/post.component';
import { Navigation } from './components/navigation/navigation';
import { Landing } from './components/landing/landing';
import { AppRoutingModule } from './app-routing-module';
import { Posts } from './components/posts/posts';
import { PostDataService } from './services/post-data.service';

@NgModule({
  declarations: [
    App,
    PostComponent,
    Navigation,
    Landing,
    Posts
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    PostDataService
  ],
  bootstrap: [App]
})
export class AppModule { }
