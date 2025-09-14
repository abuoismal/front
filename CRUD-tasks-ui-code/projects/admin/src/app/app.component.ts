import { Component, TemplateRef } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],

})
export class AppComponent {
  lang:any;
  constructor(private translate: TranslateService) {
    this.lang = localStorage.getItem('lang');
    translate.use(this.lang);
  }




  title = 'angulartasks';

}
