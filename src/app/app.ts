import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./common/card/card";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  data:any = [
  {
    imgeurl: "https://picsum.photos/300/300?random=1",
    productName: "Wireless Headphone",
    price: "2,499"
  },
  
  {
    imgeurl: "https://picsum.photos/300/300?random=2",
    productName: "Smart Watch",
    price: "3,999"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=3",
    productName: "Bluetooth Speaker",
    price: "1,799"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=4",
    productName: "Gaming Mouse",
    price: "1,299"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=5",
    productName: "Mechanical Keyboard",
    price: "2,999"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=6",
    productName: "USB-C Hub",
    price: "999"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=7",
    productName: "Laptop Backpack",
    price: "1,499"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=8",
    productName: "Portable SSD",
    price: "5,499"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=9",
    productName: "Wireless Charger",
    price: "1,199"
  },

  {
    imgeurl: "https://picsum.photos/300/300?random=10",
    productName: "Noise Cancelling Earbuds",
    price: "4,299"
  }

]
  
}
