import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';

const routes: Routes = [
	{
		path: '',
		loadChildren: () =>
			import('./pages/user-list/user-list.module').then(
				(m) => m.UserListModule
			)
	},
	{
		path: 'user/:login',
		loadChildren: () =>
			import('./pages/user-details/user-details.module').then(
				(m) => m.UserDetailsModule
			)
	},
	{ path: '**', redirectTo: '' }
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule]
})
export class AppRoutingModule {}
