import { Component } from '@angular/core';
import { BodyMap } from './components/body-map';
import { Header } from '../components/header/header';
import { Footer } from '../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [BodyMap,Header,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home { }
