import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let themeService: ThemeService;
  let languageService: LanguageService;

  beforeEach(async () => {
    localStorage.setItem('portfolio-theme', 'dark');
    localStorage.setItem('portfolio-language', 'en');

    await TestBed.configureTestingModule({
      imports: [HeaderComponent]
    })
    .compileComponents();

    themeService = TestBed.inject(ThemeService);
    languageService = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-theme');
    localStorage.removeItem('portfolio-language');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle theme when mode button is clicked', () => {
    const modeBtn = fixture.nativeElement.querySelector('.mode-btn') as HTMLButtonElement;
    expect(themeService.isDarkMode()).toBeTrue();

    modeBtn.click();
    fixture.detectChanges();

    expect(themeService.isDarkMode()).toBeFalse();
  });

  it('should switch nav labels when language changes', () => {
    const langButtons = fixture.nativeElement.querySelectorAll('.lang-btn') as NodeListOf<HTMLButtonElement>;
    langButtons[0].click();
    fixture.detectChanges();

    expect(languageService.currentLanguage()).toBe('pt');
    const navItems = Array.from(fixture.nativeElement.querySelectorAll('.nav-item') as NodeListOf<HTMLAnchorElement>)
      .map((el) => el.textContent?.trim());
    expect(navItems).toEqual(['Início', 'Experiência', 'Projetos', 'Contato']);
  });

  it('should toggle and close mobile navigation menu', () => {
    const toggleBtn = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    const navList = fixture.nativeElement.querySelector('.nav-list') as HTMLUListElement;

    expect(component.isMenuOpen()).toBeFalse();
    expect(navList.classList.contains('open')).toBeFalse();

    toggleBtn.click();
    fixture.detectChanges();

    expect(component.isMenuOpen()).toBeTrue();
    expect(navList.classList.contains('open')).toBeTrue();

    const firstNavItem = fixture.nativeElement.querySelector('.nav-item') as HTMLAnchorElement;
    firstNavItem.click();
    fixture.detectChanges();

    expect(component.isMenuOpen()).toBeFalse();
    expect(navList.classList.contains('open')).toBeFalse();
  });
});
