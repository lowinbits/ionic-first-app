import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit{

  constructor() {}

  ngOnInit() {
    // ayuda a debuguear desde el navegador: debugger;
    console.log('Hola Mundo');
  }

}
