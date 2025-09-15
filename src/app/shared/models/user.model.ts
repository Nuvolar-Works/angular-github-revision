export interface User {
	id: number;
	login: string;
	avatar_url: string;
}

export interface UserDetails {
  id: number;
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  company: string;
  location: string;
  email: string;
  blog: string;
}

export interface UserRepository {
	id: number
  name: string;
  description: string;
  html_url: string;
}

export interface UserFollower {
  id: number
  login: string
  avatar_url: string
}