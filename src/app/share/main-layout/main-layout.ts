import { Component } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatToolbar } from "@angular/material/toolbar";
import { MatListModule } from "@angular/material/list";

@Component({
  selector: 'app-main-layout',
  imports: [MatIconModule, MatSidenavModule, MatToolbar, MatListModule],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {
  opened = true;

}
