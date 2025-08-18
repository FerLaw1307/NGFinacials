import { Component } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { MatSidenavContainer, MatSidenavModule } from "@angular/material/sidenav";
import { MatToolbar } from "@angular/material/toolbar";
import { MatNavList, MatListModule } from "@angular/material/list";
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-main-layout',
  imports: [MatButton, MatIconModule, MatSidenavContainer, MatSidenavModule, MatToolbar, MatNavList, MatListModule],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayout {
  opened = true;

}
