import { Component, Input, HostListener, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { TranslateService, TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    TranslateModule,
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header implements OnChanges {
  @Input() lang: string = 'en';
  @Input() breadcrumbLevel: string | null = null;
  @Input() breadcrumbText: string | null = null;
  @Input() breadcrumbLink: string | null = null;

  activeDropdown: string | null = null;

  constructor(public translate: TranslateService) {
    this.translate.addLangs(['en', 'fr', 'de', 'es']);
    this.translate.setDefaultLang('en');
    this.translate.use(this.lang || 'en'); // guarantee it's string
  }

  ngOnChanges() {
    this.translate.use(this.lang || 'en'); // guarantee string
  }

  toggleDropdown(dropdownName: string): void {
    if (this.activeDropdown === dropdownName) {
      this.activeDropdown = null;
    } else {
      this.activeDropdown = dropdownName;
    }
  }

  changeLang(selectedLang: string) {
    this.lang = selectedLang;
    this.translate.use(selectedLang);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.nav-item')) {
      this.activeDropdown = null;
    }
  }

  onMenuOpened(dropdownName: string): void {
    this.activeDropdown = dropdownName;
  }

  onMenuClosed(): void {
    this.activeDropdown = null;
  }
}
