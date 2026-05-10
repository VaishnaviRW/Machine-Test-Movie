import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MovieCardComponent } from './shared/component/movie-card/movie-card.component';
import { MovieDashboardComponent } from './shared/component/movie-dashboard/movie-dashboard.component';
import { MobileCardComponent } from './shared/component/mobile-card/mobile-card.component';
import { MobileDashboardComponent } from './shared/component/mobile-dashboard/mobile-dashboard.component';


@NgModule({
  declarations: [
    AppComponent,
    MovieCardComponent,
    MovieDashboardComponent,
    MobileCardComponent,
    MobileDashboardComponent,
    
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
