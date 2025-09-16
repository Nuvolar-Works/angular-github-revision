import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { User, UserDetails, UserFollower, UserRepository } from '@shared/models';

import { API_CONSTANTS } from '@shared/constants';
import { GithubService } from './github.service';
import { TestBed } from '@angular/core/testing';

const mockUser: User = { id: 1, login: 'octocat', avatar_url: 'avatar.png' };
const mockUserDetails: UserDetails = { id: 1, login: 'octocat', avatar_url: 'avatar.png', name: 'Octo Cat', bio: '', blog: '', company: '', email: '', location: '' };
const mockUserRepo: UserRepository = { id: 1, name: 'repo', description: 'desc', html_url: 'url' };
const mockUserFollower: UserFollower = { id: 1, login: 'octocat', avatar_url: 'avatar.png' };

describe('GithubService', () => {
  let service: GithubService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GithubService]
    });
    service = TestBed.inject(GithubService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should search users', () => {
    const mockResponse = { items: [mockUser], total_count: 1 };
    service.searchUsers('octocat').subscribe(res => {
      expect(res.userList.length).toBe(1);
      expect(res.userList[0].login).toBe('octocat');
      expect(res.totalResults).toBe(1);
    });
    const req = httpMock.expectOne(req => req.url.includes(API_CONSTANTS.ENDPOINTS.SEARCH_USERS));
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get user details', () => {
    service.getUserDetails('octocat').subscribe(res => {
      expect(res.login).toBe('octocat');
    });
    const req = httpMock.expectOne(req => req.url.includes(API_CONSTANTS.ENDPOINTS.USERS));
    expect(req.request.method).toBe('GET');
    req.flush(mockUserDetails);
  });

  it('should get user repositories', () => {
    service.getUserRepositories('octocat').subscribe(res => {
      expect(res.userRepos.length).toBeGreaterThanOrEqual(0);
    });
    const req = httpMock.expectOne(req => req.url.includes(API_CONSTANTS.ENDPOINTS.REPOS));
    expect(req.request.method).toBe('GET');
    req.flush([mockUserRepo]);
  });

  it('should get user followers', () => {
    service.getUserFollowers('octocat').subscribe(res => {
      expect(res.userFollowers.length).toBeGreaterThanOrEqual(0);
    });
    const req = httpMock.expectOne(req => req.url.includes(API_CONSTANTS.ENDPOINTS.FOLLOWERS));
    expect(req.request.method).toBe('GET');
    req.flush([mockUserFollower]);
  });
});
