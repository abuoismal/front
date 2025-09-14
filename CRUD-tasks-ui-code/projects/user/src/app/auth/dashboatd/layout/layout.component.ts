import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  lang: any= 'en';
  constructor(private translate: TranslateService,private router: Router) {
    this.lang= this.translate.currentLang
   }

  ngOnInit(): void {
  }

  changelang() {
    if (this.lang === 'en') {
      localStorage.setItem('lang', 'ar');
    } else {
      localStorage.setItem('lang', 'en');
    }
     window.location.reload();

  }
  logout() {
  this.router.navigate(['/auth/login']);
    localStorage.removeItem('token');

  }
}
