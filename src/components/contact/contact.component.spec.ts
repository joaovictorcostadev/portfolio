import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/services/language.service';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let languageService: LanguageService;

  beforeEach(async () => {
    localStorage.setItem('portfolio-language', 'pt');

    await TestBed.configureTestingModule({
      imports: [ContactComponent],
    }).compileComponents();

    languageService = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-language');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render email, WhatsApp, and LinkedIn contact links', () => {
    const hrefs = Array.from(
      fixture.nativeElement.querySelectorAll('.card-actions a') as NodeListOf<HTMLAnchorElement>
    ).map((el) => el.getAttribute('href'));

    expect(hrefs).toEqual([
      'mailto:joaovictorcosta.dev@gmail.com',
      'https://wa.me/5562992543166',
      'https://www.linkedin.com/in/jvcostadev/',
    ]);
  });

  it('should update labels when language switches to English', () => {
    languageService.setLanguage('en');
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('.section-title') as HTMLHeadingElement;
    expect(title.textContent?.trim()).toBe('Contact');
  });
});
