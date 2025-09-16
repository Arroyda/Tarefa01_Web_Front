import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConverterTemperatura } from './converter-temperatura';

describe('ConverterTemperatura', () => {
  let component: ConverterTemperatura;
  let fixture: ComponentFixture<ConverterTemperatura>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConverterTemperatura]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConverterTemperatura);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
