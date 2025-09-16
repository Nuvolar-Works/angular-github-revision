import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserFacadeService } from '../../core/store/entity/user/user-facade.service';
import { UserListComponent } from './user-list.component';
import { of } from 'rxjs';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userFacadeSpy: jasmine.SpyObj<UserFacadeService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    userFacadeSpy = jasmine.createSpyObj('UserFacadeService', [
      'clearUserList', 'getUserList', 'getMoreUsers'
    ], {
      userList$: of([]),
      isUserListLoading$: of(false),
      isUserListLimitReached$: of(false)
    });
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [UserListComponent],
      providers: [
        { provide: UserFacadeService, useValue: userFacadeSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getUserList on valid search input', fakeAsync(() => {
    component.searchControl.setValue('octocat');
    tick(800);
    fixture.detectChanges();
    expect(userFacadeSpy.getUserList).toHaveBeenCalledWith('octocat');
  }));

  it('should call onUserClick and navigate', () => {
    component.onUserClick('octocat');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/user', 'octocat']);
  });
});
