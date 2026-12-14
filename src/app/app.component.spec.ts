import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { AuthService } from './auth.service';
import { FinanceService } from './finance.service';
import { User } from './models';

describe('AppComponent', () => {
  let userSig = signal<User | null>(null);
  let loadSpy: jasmine.Spy;
  let logoutSpy: jasmine.Spy;

  beforeEach(async () => {
    userSig = signal<User | null>(null);
    loadSpy = jasmine.createSpy('load');
    logoutSpy = jasmine.createSpy('logout');

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { user: userSig, logout: logoutSpy } },
        { provide: FinanceService, useValue: { load: loadSpy } },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should expose 6 authenticated navigation links', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.links).toEqual([
      'dashboard',
      'budgets',
      'expenses',
      'income',
      'goals',
      'reports',
    ]);
  });

  it('should hide nav links when signed out and show them when signed in', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('nav')?.textContent).toContain('BudgetTracker');
    expect(compiled.querySelectorAll('nav a').length).toBe(0);

    userSig.set({ id: 'u1', name: 'Test User', email: 'test@example.com' });
    fixture.detectChanges();

    expect(compiled.querySelectorAll('nav a').length).toBe(6);
    expect(compiled.querySelector('nav')?.textContent).toContain('Test User');
    expect(loadSpy).toHaveBeenCalled();
  });
});
