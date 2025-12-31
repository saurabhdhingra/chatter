<script lang="ts">
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { marked } from 'marked';
  import { env } from '$env/dynamic/public';

  let isOpen = $state(false);
  let messages = $state([
    { role: 'assistant', content: 'Hi there! I’m the Spur AI assistant. How can I help you with our premium collection today?' }
  ]);
  let inputValue = $state('');
  let isLoading = $state(false);
  let sessionId = $state('');

  const baseUrl = env.PUBLIC_BASE_URL || 'http://localhost:3000';

  let messageContainer = $state<HTMLDivElement | undefined>(undefined);

  // function to scroll to latest msg
  function scrollToBottom() {
    if (messageContainer) {
      setTimeout(() => {
        messageContainer.scrollTop = messageContainer.scrollHeight;
      }, 50);
    }
  }

  onMount(async () => {
    const savedSessionId = localStorage.getItem('spur_chat_session');
    if (savedSessionId) {
      sessionId = savedSessionId;
      try {
        const resp = await fetch(`${baseUrl}/chat/sessions/${sessionId}`);
        if (resp.ok) {
          const data = await resp.json();
          if (data.messages && data.messages.length > 0) {
            messages = data.messages.map((m: any) => ({
              role: m.role,
              content: m.content
            }));
          }
        }
      } catch (e) {
        console.error('Failed to load history');
      }
    }
  });

  async function sendMessage() {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue;
    if (userMessage.length > 1000) {
      alert("Message is too long. Please keep it under 1000 characters.");
      return;
    }
    inputValue = '';
    messages.push({ role: 'user', content: userMessage });
    isLoading = true;
    scrollToBottom();

    try {
      const resp = await fetch(`${baseUrl}/chat/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId || undefined
        })
      });

      const data = await resp.json();
      if (data.reply) {
        messages.push({ role: 'assistant', content: data.reply });
        sessionId = data.sessionId;
        localStorage.setItem('spur_chat_session', sessionId);
      } else {
        messages.push({ role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' });
      }
    } catch (e) {
      messages.push({ role: 'assistant', content: 'Couldn\'t connect to backend.' });
    } finally {
      isLoading = false;
      scrollToBottom();
    }
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') sendMessage();
  }

  function renderMarkdown(content: string) {
    return marked.parse(content);
  }
</script>

<div id="chat-widget-root">
  {#if isOpen}
    <div class="chat-panel" transition:slide={{ axis: 'y' }}>
      <div class="chat-header">
        <div class="agent-info">
          <div class="status-dot"></div>
          <div>
            <h3>Spur Assistant</h3>
            <p>AI Support</p>
          </div>
        </div>
        <button class="close-btn" onclick={() => isOpen = false} aria-label="Close Chat">×</button>
      </div>

      <div class="messages" bind:this={messageContainer}>
        {#each messages as msg}
          <div class="message {msg.role}">
            <div class="bubble">
              {#if msg.role === 'assistant'}
                {@html renderMarkdown(msg.content)}
              {:else}
                {msg.content}
              {/if}
            </div>
          </div>
        {/each}
        {#if isLoading}
          <div class="message assistant">
            <div class="bubble typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        {/if}
      </div>

      <div class="input-area">
        <input 
          type="text" 
          placeholder="Ask about our products..." 
          bind:value={inputValue}
          onkeydown={handleKeydown}
        />
        <button class="send-btn" onclick={sendMessage} disabled={isLoading || !inputValue.trim()} aria-label="Send Message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
    </div>
  {/if}

  <button class="chat-bubble-btn" onclick={() => isOpen = !isOpen} aria-label="Toggle Chat">
    {#if !isOpen}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    {:else}
      <span style="font-size: 2rem; font-weight: bold;">↓</span>
    {/if}
  </button>
</div>

<style>
  .chat-panel {
    position: absolute;
    bottom: 80px;
    left: 0;
    width: 360px;
    height: 500px;
    background: white;
    border-radius: 16px;
    box-shadow: var(--shadow-lg);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: 1px solid #e2e8f0;
  }
  .chat-header {
    background: #0f172a;
    color: white;
    padding: 1rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .agent-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .agent-info h3 {
    color: white;
    font-size: 1rem;
    margin: 0;
  }
  .agent-info p {
    font-size: 0.75rem;
    color: #94a3b8;
    margin: 0;
  }
  .status-dot {
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
  }
  .close-btn {
    background: none;
    border: none;
    color: #94a3b8;
    font-size: 1.5rem;
    cursor: pointer;
  }
  .messages {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: #f8fafc;
  }
  .message {
    display: flex;
    max-width: 85%;
  }
  .message.user {
    align-self: flex-end;
  }
  .message.assistant {
    align-self: flex-start;
  }
  .bubble {
    padding: 0.75rem 1rem;
    border-radius: 12px;
    font-size: 0.95rem;
    line-height: 1.4;
    white-space: pre-wrap;
  }
  .message.user .bubble {
    background: var(--primary);
    color: white;
    border-bottom-right-radius: 2px;
  }
  .message.assistant .bubble {
    background: white;
    color: var(--text-main);
    border-bottom-left-radius: 2px;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  }

  .bubble :global(p) {
    margin-bottom: 0.5rem;
  }
  .bubble :global(p:last-child) {
    margin-bottom: 0;
  }
  .bubble :global(ul), .bubble :global(ol) {
    margin-left: 1.25rem;
    margin-bottom: 0.5rem;
  }
  .bubble :global(li) {
    margin-bottom: 0.25rem;
  }

  .input-area {
    padding: 1rem;
    background: white;
    border-top: 1px solid #e2e8f0;
    display: flex;
    gap: 0.5rem;
  }
  .input-area input {
    flex: 1;
    border: 1px solid #e2e8f0;
    padding: 0.6rem 1rem;
    border-radius: 8px;
    outline: none;
  }
  .input-area input:focus {
    border-color: var(--primary);
  }
  .send-btn {
    background: var(--primary);
    color: white;
    border: none;
    width: 38px;
    height: 38px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .send-btn:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .send-btn svg {
    width: 18px;
    height: 18px;
  }

  .typing {
    display: flex;
    gap: 4px;
    padding: 0.5rem 0.8rem;
  }
  .typing span {
    width: 6px;
    height: 6px;
    background: #cbd5e1;
    border-radius: 50%;
    animation: bounce 1.4s infinite ease-in-out both;
  }
  .typing span:nth-child(1) { animation-delay: -0.32s; }
  .typing span:nth-child(2) { animation-delay: -0.16s; }

  @keyframes bounce {
    0%, 80%, 100% { transform: scale(0); }
    40% { transform: scale(1.0); }
  }
</style>
