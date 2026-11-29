import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let doc: Document;

  beforeEach(() => {
    localStorage.removeItem('portfolio-theme');
    TestBed.configureTestingModule({});
    doc = TestBed.inject(DOCUMENT);
    doc.documentElement.classList.remove('light');
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.removeItem('portfolio-theme');
    doc.documentElement.classList.remove('light');
  });

  it('should default to dark mode', () => {
    expect(service.theme()).toBe('dark');
    expect(service.isDarkMode()).toBeTrue();
    expect(doc.documentElement.classList.contains('light')).toBeFalse();
  });

  it('should toggle between dark and light mode and update the root class', () => {
    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('light');
    expect(service.isDarkMode()).toBeFalse();
    expect(doc.documentElement.classList.contains('light')).toBeTrue();
    expect(localStorage.getItem('portfolio-theme')).toBe('light');

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.theme()).toBe('dark');
    expect(service.isDarkMode()).toBeTrue();
    expect(doc.documentElement.classList.contains('light')).toBeFalse();
    expect(localStorage.getItem('portfolio-theme')).toBe('dark');
  });
});
