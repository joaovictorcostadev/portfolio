import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/services/language.service';
import { ExperienceComponent } from './experience.component';

describe('ExperienceComponent', () => {
  let component: ExperienceComponent;
  let fixture: ComponentFixture<ExperienceComponent>;
  let languageService: LanguageService;

  beforeEach(async () => {
    localStorage.setItem('portfolio-language', 'pt');

    await TestBed.configureTestingModule({
      imports: [ExperienceComponent],
    }).compileComponents();

    languageService = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-language');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the three experiences in order', () => {
    const companies = Array.from(
      fixture.nativeElement.querySelectorAll('.company') as NodeListOf<HTMLSpanElement>
    ).map((el) => el.textContent?.trim());

    expect(companies).toEqual(['Ipasgo Saúde', 'Sysout Tecnologia', 'Pacto Soluções']);

    const firstRole = fixture.nativeElement.querySelector('.role') as HTMLHeadingElement;
    expect(firstRole.textContent?.trim()).toBe('Analista de Sistemas IV');
  });

  it('should update experience content when language switches to English', () => {
    languageService.setLanguage('en');
    fixture.detectChanges();

    const firstRole = fixture.nativeElement.querySelector('.role') as HTMLHeadingElement;
    expect(firstRole.textContent?.trim()).toBe('Systems Analyst IV');
  });
});
