import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDahboardComponent } from './post-dahboard.component';

describe('PostDahboardComponent', () => {
  let component: PostDahboardComponent;
  let fixture: ComponentFixture<PostDahboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDahboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDahboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
