import { Component } from '@angular/core';
import { BodyMap } from './components/body-map';

@Component({
  selector: 'app-home',
  imports: [BodyMap],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home { }
