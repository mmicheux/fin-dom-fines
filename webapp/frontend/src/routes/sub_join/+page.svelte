<script>
  import { goto } from '$app/navigation';

  let roomCode = '';
  let startFee = 10.00; // Placeholder for initial start fee
  let errorMessage = '';

  async function handleJoinSession() {
    errorMessage = '';
    try {
      // This is a placeholder for actual payment processing
      console.log(`Processing start fee of $${startFee} for room: ${roomCode}`);
      
      const response = await fetch('/api/sessions/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roomCode, startFee }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Session joined successfully', data);
        // Redirect to video session page
        goto(`/session/${roomCode}`); 
      } else {
        errorMessage = data.message || 'Failed to join session';
      }
    } catch (error) {
      console.error('Join session error:', error);
      errorMessage = 'Network error or server unavailable';
    }
  }
</script>

<div class="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
  <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h1 class="text-2xl font-bold text-center mb-6">Join Session</h1>
    
    {#if errorMessage}
      <p class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        {errorMessage}
      </p>
    {/if}

    <form on:submit|preventDefault={handleJoinSession} class="space-y-4">
      <div>
        <label for="roomCode" class="block text-sm font-medium text-gray-700">Room Code</label>
        <input
          type="text"
          id="roomCode"
          bind:value={roomCode}
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          required
        />
      </div>
      <div>
        <label for="startFee" class="block text-sm font-medium text-gray-700">Start Fee (USD)</label>
        <input
          type="number"
          id="startFee"
          bind:value={startFee}
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          step="0.01"
          min="0"
          required
        />
      </div>
      <button
        type="submit"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Join Session & Pay Start Fee
      </button>
    </form>
  </div>
</div>
