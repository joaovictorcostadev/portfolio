import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/services/language.service';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;
  let languageService: LanguageService;

  beforeEach(async () => {
    localStorage.setItem('portfolio-language', 'pt');

    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    languageService = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-language');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all three project cards with expected URLs', () => {
    const titles = Array.from(
      fixture.nativeElement.querySelectorAll('.project-title') as NodeListOf<HTMLHeadingElement>
    ).map((el) => el.textContent?.trim());

    expect(titles).toEqual([
      'Pequi Shorter',
      'Psicóloga Raquel Nunes',
      'Vertical Treinamentos',
    ]);

    const urls = Array.from(
      fixture.nativeElement.querySelectorAll('.visit-btn') as NodeListOf<HTMLAnchorElement>
    ).map((el) => el.href);

    expect(urls).toEqual([
      'https://pequi-shorter.joaovictorcosta.com.br/',
      'https://psiraquelnunes.com.br/',
      'https://vertical-treinamentos-links.web.app/',
    ]);
  });

  it('should update project copy when language changes', () => {
    languageService.setLanguage('en');
    fixture.detectChanges();

    const visitBtn = fixture.nativeElement.querySelector('.visit-btn span') as HTMLSpanElement;
    expect(visitBtn.textContent?.trim()).toBe('Visit project');
  });
});
