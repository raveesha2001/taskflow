import type {
  LoginCredentials,
  AuthResponse,
} from '../types/auth';

export const authService = {
  async login(
    credentials: LoginCredentials
  ): Promise<AuthResponse> {
    await new Promise((resolve) =>
      setTimeout(resolve, 600)
    );

    if (
      credentials.email.trim().toLowerCase() !==
        'test@gmail.com' ||
      credentials.password !== 'abc123'
    ) {
      throw new Error('Invalid email or password.');
    }

    return {
      user: {
        id: 1,
        name: 'Test User',
        email: 'test@gmail.com',
      },
      token: `taskflow-demo-${crypto.randomUUID()}`,
    };
  },
};