import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/services/language.service';
import { PresentationComponent } from './presentation.component';

describe('PresentationComponent', () => {
  let component: PresentationComponent;
  let fixture: ComponentFixture<PresentationComponent>;
  let languageService: LanguageService;

  beforeEach(async () => {
    localStorage.setItem('portfolio-language', 'pt');

    await TestBed.configureTestingModule({
      imports: [PresentationComponent],
    }).compileComponents();

    languageService = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(PresentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-language');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the presentation text in the active language', () => {
    const bioParagraphs = fixture.nativeElement.querySelectorAll('.bio p') as NodeListOf<HTMLParagraphElement>;
    expect(bioParagraphs.length).toBe(2);
    expect(bioParagraphs[0].textContent).toContain('Sou desenvolvedor full-stack');

    languageService.setLanguage('en');
    fixture.detectChanges();

    expect(bioParagraphs[0].textContent).toContain("I'm a full-stack developer");
  });

  it('should render LinkedIn, GitHub, and WhatsApp links', () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('.social-btn') as NodeListOf<HTMLAnchorElement>
    ).map((anchor) => anchor.href);

    expect(links).toContain('https://wa.me/5562992543166');
    expect(links).toContain('https://www.linkedin.com/in/jvcostadev/');
    expect(links).toContain('https://github.com/joaovictorcostadev');
  });
});
