import * as UserActions from './user.actions';

import { Action, Store } from '@ngrx/store';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { addMatchers, cold, hot, initTestScheduler } from 'jasmine-marbles';

import { Actions } from '@ngrx/effects';
import { MockStore } from '@app/mocks';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';
import { TestColdObservable } from 'jasmine-marbles/src/test-observables';
import { UserEffects } from './user.effects';
import { UserInfo } from '@app/models';
import { UserInfoService } from '@app/services';
import { provideMockActions } from '@ngrx/effects/testing';

const store = {
	dispatch: jasmine.createSpy('dispatch')
};

describe('User Effects', () => {
	let actions: Observable<any> = new Actions();
	let effects: UserEffects;
	let actionForEffect: Action;
	let expectedCompletion: Action;
	let callResponse: TestColdObservable;
	let expectedResponse: TestColdObservable;
	const userInfo: UserInfo = {
		customerId: null,
		userId: null,
		userName: null,
		userFullName: null,
		companyName: null,
		userType: null,
		email: null,
		phoneNumber: null,
		stickyDepartureAirport: null,
		flightPlanningBlocked: true,
		flightPlanningCustomer: true
	};

	const userServiceSpy = jasmine.createSpyObj('UserInfoService', [
		'getUserInfo'
	]);
	const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

	beforeEach(() => {
		TestBed.configureTestingModule({
			schemas: [NO_ERRORS_SCHEMA, CUSTOM_ELEMENTS_SCHEMA],
			providers: [
				UserEffects,
				{
					provide: UserInfoService,
					useValue: userServiceSpy
				},
				{ provide: Store, useClass: MockStore },
				{ provide: Router, useValue: routerSpy },
				provideMockActions(() => actions)
			],
			imports: [RouterTestingModule]
		});
		effects = TestBed.get(UserEffects);
		initTestScheduler();
		addMatchers();
	});

	describe('getUserInfo$', () => {
		it('should dispatch getUserInfoSuccess when the service call has worked', () => {
			actionForEffect = UserActions.getUserInfo();
			expectedCompletion = UserActions.getUserInfoSuccess({
				userInfo: userInfo
			});
			// as the actions can be dispatched before our test start listening to it
			// action dispatched after 10 frame delay
			actions = hot('-a-', {
				a: actionForEffect
			});
			// after another 10 frame delay we recieve the response for the http call
			callResponse = cold('-b|', {
				b: userInfo
			});
			// hence the result will have 10 + 10 = 20 frame delays
			expectedResponse = cold('--c', {
				c: expectedCompletion
			});
			userServiceSpy.getUserInfo.and.returnValue(callResponse);
			effects.getUserInfo$.subscribe((response) => {
				expect(response).toEqual(expectedCompletion);
			});
		});

		it('should dispatch getUserInfoFailure in case an error happens inside the service method', () => {
			const error = {
				status: 401
			};

			actionForEffect = UserActions.getUserInfo();
			expectedCompletion = UserActions.getUserInfoFailure({
				payload: error
			});

			actions = hot('-a-', { a: actionForEffect });

			// emit an error
			callResponse = cold('-#|', {}, error);
			expectedResponse = cold('--c', {
				c: expectedCompletion
			});

			userServiceSpy.getUserInfo.and.returnValue(callResponse);
			expect(effects.getUserInfo$).toBeObservable(expectedResponse);
		});
	});
});
