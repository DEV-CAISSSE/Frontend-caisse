import { Component } from '@angular/core';
import { TempComponent } from "./template/temp/temp.component";

@Component({
  selector: 'app-root',
  imports: [TempComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'CAISSETEST';
}
