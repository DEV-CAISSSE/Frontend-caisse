import { Component } from '@angular/core';
import { LayoutHeaderComponent } from "../composant/layout-header/layout-header.component";
import { AppRoutingModule } from "../../app-routing.module";
import { LayoutCustomeComponent } from "../composant/layout-custome/layout-custome.component";
import { LayoutMenuComponent } from "../composant/layout-menu/layout-menu.component";

@Component({
  selector: 'app-layout-main',
  imports: [LayoutHeaderComponent, AppRoutingModule, LayoutCustomeComponent, LayoutMenuComponent],
  templateUrl: './layout-main.component.html',
  styleUrl: './layout-main.component.scss'
})
export class LayoutMainComponent {

}
