import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { CommentsList } from './features/comments/pages/comments-list/comments-list';
import { Comments } from './features/comments/components/comments/comments';

@NgModule({
  declarations: [
    App,
    CommentsList,
    Comments
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
