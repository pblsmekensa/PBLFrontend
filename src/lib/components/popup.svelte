<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		open: boolean;
		title: string;
		icon?: string;
		tone?: 'danger' | 'warning' | 'primary';
		confirmLabel: string;
		cancelLabel?: string;
		loading?: boolean;
		error?: string;
		onconfirm: () => void;
		oncancel: () => void;
		children?: Snippet;
	};

	let {
		open,
		title,
		icon = 'ri-alert-line',
		tone = 'danger',
		confirmLabel,
		cancelLabel = 'Batal',
		loading = false,
		error = '',
		onconfirm,
		oncancel,
		children
	}: Props = $props();

	const uid = $props.id();
	let dialog = $state<HTMLDialogElement>();

	$effect(() => {
		if (open && !dialog?.open) dialog?.showModal();
		else if (!open && dialog?.open) dialog.close();
	});

	function cancel() {
		if (!loading) oncancel();
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="{uid}-title"
	oncancel={(e) => {
		e.preventDefault();
		cancel();
	}}
	onclose={() => {
		// browser bisa menutup paksa (Escape dua kali), samakan lagi dengan state
		if (!open) return;
		if (loading) dialog?.showModal();
		else oncancel();
	}}
	onclick={(e) => e.target === e.currentTarget && cancel()}
>
	{#if open}
		<div class="box">
			<span class="ico {tone}"><i class={icon}></i></span>
			<h2 id="{uid}-title">{title}</h2>
			<div class="body">{@render children?.()}</div>

			{#if error}
				<div class="error" role="alert">{error}</div>
			{/if}

			<div class="actions">
				<button type="button" class="cancel" disabled={loading} onclick={cancel}>
					{cancelLabel}
				</button>
				<button
					type="button"
					class="confirm"
					class:primary={tone === 'primary'}
					disabled={loading}
					onclick={onconfirm}
				>
					{loading ? 'Memproses...' : confirmLabel}
				</button>
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: min(100% - 32px, 420px);
		max-height: calc(100dvh - 32px);
		margin: auto;
		padding: 0;
		overflow-y: auto;
		color: var(--color-on-dark);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: 20px;
		box-shadow: 0 20px 60px rgb(0 0 0 / 0.5);
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 0.65);
		backdrop-filter: blur(2px);
	}

	.box {
		padding: 24px;
	}

	.ico {
		--tone: var(--color-danger);
		display: grid;
		place-items: center;
		width: 48px;
		height: 48px;
		margin-bottom: 14px;
		font-size: 1.5rem;
		color: var(--tone);
		background: color-mix(in srgb, var(--tone) 14%, transparent);
		border-radius: 14px;
	}

	.ico.warning {
		--tone: var(--color-warning);
	}

	.ico.primary {
		--tone: var(--color-primary);
	}

	h2 {
		font-size: 1.2rem;
		font-weight: 700;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin: 8px 0 18px;
		font-size: 0.9rem;
		color: var(--color-neutral);
		overflow-wrap: anywhere;
	}

	.body :global(ul) {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-left: 18px;
		list-style: disc;
	}

	.body :global(strong) {
		color: var(--color-on-dark);
	}

	.error {
		margin-bottom: 16px;
		padding: 12px 16px;
		font-size: 0.9rem;
		color: var(--color-danger);
		background: color-mix(in srgb, var(--color-danger) 12%, transparent);
		border: 1px solid color-mix(in srgb, var(--color-danger) 35%, transparent);
		border-radius: 12px;
	}

	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 10px;
	}

	button {
		height: 42px;
		padding: 0 18px;
		font: inherit;
		font-weight: 600;
		color: var(--color-on-dark);
		border-radius: 12px;
		cursor: pointer;
	}

	.cancel {
		background: var(--color-surface);
		border: 1px solid var(--color-border);
	}

	.confirm {
		background: var(--color-danger);
		border: 0;
	}

	.confirm.primary {
		background: var(--color-primary);
	}

	button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
    
	button:focus-visible {
		outline: 2px solid var(--color-link);
		outline-offset: 2px;
	}
</style>
