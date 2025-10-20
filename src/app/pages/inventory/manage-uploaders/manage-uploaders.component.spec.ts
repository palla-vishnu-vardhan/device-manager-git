import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageUploadersComponent } from './manage-uploaders.component';

describe('ManageUploadersComponent', () => {
  let component: ManageUploadersComponent;
  let fixture: ComponentFixture<ManageUploadersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageUploadersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageUploadersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
