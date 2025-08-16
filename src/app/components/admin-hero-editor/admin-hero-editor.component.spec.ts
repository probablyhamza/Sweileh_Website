import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminHeroEditorComponent } from './admin-hero-editor.component';

describe('AdminHeroEditorComponent', () => {
  let component: AdminHeroEditorComponent;
  let fixture: ComponentFixture<AdminHeroEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminHeroEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminHeroEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
