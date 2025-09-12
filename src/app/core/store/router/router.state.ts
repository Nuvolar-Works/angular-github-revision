import { Params } from '@angular/router';
export interface RouterStateUrl {
	url: string;
	queryParams: Params;
	params: Params;
}

export interface RouterRootState {
	state: RouterStateUrl;
	navigationId: number;
}
