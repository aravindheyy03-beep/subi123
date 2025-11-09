// Authentication service for handling user login and roles
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

class AuthService {
  // Simulate user database
  private users: User[] = [
    {
      id: '1',
      email: 'user@example.com',
      name: 'Regular User',
      role: 'user'
    },
    {
      id: '2',
      email: 'admin@example.com',
      name: 'Admin User',
      role: 'admin'
    },
    // We'll also allow the example credentials from the prompt
    {
      id: '3',
      email: 'aravindheyy@gmail.com',
      name: 'Aravindh',
      role: 'user'
    }
  ];

  // Login method - only allow password "12345678"
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string } | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find user by email
    const user = this.users.find(u => u.email === credentials.email);
    
    // Only allow login with password "12345678"
    if (user && credentials.password === '12345678') {
      // Generate a simple token (in a real app, this would be a JWT or similar)
      const token = btoa(JSON.stringify({ 
        id: user.id, 
        email: user.email, 
        role: user.role,
        exp: Date.now() + 3600000 // 1 hour expiration
      }));
      
      return { user, token };
    }
    
    return null;
  }

  // Get current user from token
  getCurrentUser(): User | null {
    const token = localStorage.getItem('authToken');
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token));
      // Check if token is expired
      if (payload.exp < Date.now()) {
        this.logout();
        return null;
      }
      
      return {
        id: payload.id,
        email: payload.email,
        name: payload.name || payload.email.split('@')[0],
        role: payload.role
      };
    } catch (error) {
      console.error('Error parsing token:', error);
      this.logout();
      return null;
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Check if user is admin
  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'admin';
  }

  // Logout method
  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('memories'); // Clear memories on logout
  }

  // Set authentication token
  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
    localStorage.setItem('isAuthenticated', 'true');
  }
}

export default new AuthService();