import { Component } from '@angular/core';
import { MatDivider } from "@angular/material/divider";
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
@Component({
  selector: 'app-settings',
  standalone:true,
  imports: [MatDivider, MatIcon, MatButton],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

}
