import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CoinService } from '../coin.service';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule,UpperCasePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  coins:any[]=[];

constructor(private http:HttpClient, private coinService:CoinService){}

ngOnInit(){
  this.coinService.getCoins().subscribe({
    next:(response)=>{
      this.coins = response
    },
    error(err) {
      console.log("err",err)
    },
  })
}

}
