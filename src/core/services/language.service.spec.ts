import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  let service: LanguageService;
  let doc: Document;

  beforeEach(() => {
    localStorage.setItem('portfolio-language', 'en');
    TestBed.configureTestingModule({});
    doc = TestBed.inject(DOCUMENT);
    service = TestBed.inject(LanguageService);
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-language');
  });

  it('should switch languages and update translations and document lang', () => {
    TestBed.flushEffects();
    expect(service.currentLanguage()).toBe('en');
    expect(service.translations().header.nav.home).toBe('Home');
    expect(doc.documentElement.lang).toBe('en');

    service.setLanguage('pt');
    TestBed.flushEffects();

    expect(service.currentLanguage()).toBe('pt');
    expect(service.translations().header.nav.home).toBe('Início');
    expect(doc.documentElement.lang).toBe('pt-BR');
    expect(localStorage.getItem('portfolio-language')).toBe('pt');
  });
});
