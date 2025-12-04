import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the'
  title1='HTML is used to display text, images, videos, links, tables, forms, buttons, etc., on a webpage'
  title2='Angular is a framework used to build single-page applications (SPA).It is built using TypeScript and developed by Google.'
  title3='CSS is used to style a webpage.HTML builds the structure, while CSS makes it look beautiful, clean, and responsive.'
  title4='Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text'
  title5 = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the'
  title6 = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the'
  title7 = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the'

  courseDetails={
    title:'MEAN Stack',
    students:123456789,
    rating:4.5,
    price:199.9,
    releaseDate:new Date(2025,1,26)
  }
}
