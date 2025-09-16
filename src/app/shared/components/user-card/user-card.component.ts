import { Component, Input } from '@angular/core';
import { EventEmitter, Output } from '@angular/core';

import { User } from '@shared/models';

@Component({
	selector: 'app-user-card',
	templateUrl: './user-card.component.html',
	styleUrls: ['./user-card.component.scss'],
	standalone: false
})
export class UserCardComponent {
	@Input() user: User | undefined = {} as User;
	@Input() isClickEnabled: boolean = true;
	@Output() onCardClick = new EventEmitter<string>();

	public onClick(userLogin: string | undefined): void {
		if (userLogin !== undefined) {
			this.onCardClick.emit(userLogin);
		}
	}
}
