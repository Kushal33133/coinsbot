import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoinService {

  private Url = "https://api.coingecko.com/api/v3"

  //api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1


//api.coingecko.com/api/v3coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1


  constructor(private http:HttpClient) { }

  getCoins(vs_Currency='usd',per_page=10,page=1):Observable<any>{
    return this.http.get(`${this.Url}/coins/markets`,{
      params:{
        vs_currency:vs_Currency,
        order:'market_cap_desc',
        per_page:per_page.toString(),
        page:page.toString()
      }
    })
  
  }
}
