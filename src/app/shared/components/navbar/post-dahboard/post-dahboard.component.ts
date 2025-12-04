import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Ipost } from './models/post';

@Component({
  selector: 'app-post-dahboard',
  templateUrl: './post-dahboard.component.html',
  styleUrls: ['./post-dahboard.component.scss']
})
export class PostDahboardComponent implements OnInit {

  
  POST_URL:string=`https://jsonplaceholder.typicode.com/posts`
  POSTArr:Array<Ipost>=[]

  constructor(
    private _httpClient : HttpClient
  ) { }
  
  ngOnInit(): void {
    this._httpClient.get<Array<Ipost>>(this.POST_URL)
    .subscribe(res=>{
      console.log(res);
      this.POSTArr=res;
      
    })
  }


}
