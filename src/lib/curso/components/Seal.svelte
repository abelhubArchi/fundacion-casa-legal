<script lang="ts">
	/** Sello circular: logo oficial de la Fundación rodeado de texto en círculo */
	import { asset } from '$app/paths';
	let { size = 44, spin = false, text = 'FUNDACIÓN CASA LEGAL · DERECHO PROPIETARIO · ' }: { size?: number; spin?: boolean; text?: string } =
		$props();
	const uid = $props.id();
	const id = `seal-${uid}`;
</script>

<svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" class="seal">
	<defs>
		<linearGradient id="{id}-g" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#f2d48e" />
			<stop offset=".55" stop-color="#d4a64a" />
			<stop offset="1" stop-color="#9a7326" />
		</linearGradient>
		<path id="{id}-c" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
	</defs>
	<circle cx="60" cy="60" r="57" fill="none" stroke="url(#{id}-g)" stroke-width="1.4" />
	<circle cx="60" cy="60" r="35" fill="none" stroke="url(#{id}-g)" stroke-width="1" opacity=".7" />
	<g class:spin>
		<text font-family="JetBrains Mono, monospace" font-size="9.2" letter-spacing="2.6" fill="url(#{id}-g)">
			<textPath href="#{id}-c">{text}</textPath>
		</text>
	</g>
	<image href={asset(size > 90 ? 'brand/logo-mark-640.webp' : 'brand/logo-mark-160.webp')} x="33" y="35" width="54" height="50" preserveAspectRatio="xMidYMid meet" />
</svg>

<style>
	.seal {
		flex-shrink: 0;
	}
	.spin {
		transform-origin: 60px 60px;
		animation: spin 28s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
