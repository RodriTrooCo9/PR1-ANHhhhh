import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaTecnica } from './area-tecnica';

describe('AreaTecnica', () => {
  let component: AreaTecnica;
  let fixture: ComponentFixture<AreaTecnica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaTecnica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaTecnica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
