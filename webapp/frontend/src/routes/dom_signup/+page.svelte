<script lang="ts">
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let confirmPassword = '';
  let errorMessage = '';

  async function handleSignup() {
    errorMessage = '';

    if (password !== confirmPassword) {
      errorMessage = 'Passwords do not match.';
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Assuming successful registration leads directly to login or token storage
        console.log('Registration successful!', data);
        // Store token if returned, then redirect to dashboard
        if (data.token) {
          localStorage.setItem('jwt', data.token);
        }
        goto('/dom_dashboard'); // Redirect to DOM dashboard
      } else {
        errorMessage = data.message || 'Registration failed.';
      }
    } catch (error) {
      console.error('Signup error:', error);
      errorMessage = 'An error occurred during registration.';
    }
  }
</script>

<div class="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
  <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h1 class="text-3xl font-bold mb-6 text-center text-gray-800">DOM Sign Up</h1>

    {#if errorMessage}
      <p class="text-red-500 text-center mb-4">{errorMessage}</p>
    {/if}

    <form on:submit|preventDefault={handleSignup} class="space-y-4">
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          bind:value={email}
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          bind:value={password}
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <div>
        <label for="confirmPassword" class="block text-sm font-medium text-gray-700">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          bind:value={confirmPassword}
          required
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <button
        type="submit"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Sign Up
      </button>
    </form>
    <p class="mt-6 text-center text-sm text-gray-600">
      Already have an account? <a href="/dom_login" class="font-medium text-indigo-600 hover:text-indigo-500">Log In</a>
    </p>
  </div>
</div>

