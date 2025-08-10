import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { UserModule } from './module/user/user.module';


@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule, // Needed for [(ngModel)]
    UserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
