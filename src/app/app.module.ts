import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SummaryPipe } from './shared/components/navbar/pipes/summary.pipe';
import { PostDahboardComponent } from './shared/components/navbar/post-dahboard/post-dahboard.component';
import{HttpClientModule} from '@angular/common/http';
import { PostCardComponent } from './post-card/post-card.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SummaryPipe,
    PostDahboardComponent,
    PostCardComponent,
    
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
