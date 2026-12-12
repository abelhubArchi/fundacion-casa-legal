<script lang="ts">
	/**
	 * Escena 3D del hero: una balanza de la justicia dorada flotando dentro
	 * de una "casa" de columnas, con polvo de oro. Carga diferida de three.js,
	 * se pausa fuera de pantalla y libera memoria al desmontar.
	 */
	import { onMount } from 'svelte';
	import { MQ, prefersReduced } from '#lib/motion.ts';

	let { progress = 0 }: { progress?: number } = $props();

	let host: HTMLDivElement;
	let failed = $state(false);
	let loaded = $state(false);
	let scrollP = 0;

	$effect(() => {
		scrollP = progress;
	});

	onMount(() => {
		let disposed = false;
		let cleanup = () => {};

		const start = async () => {
			try {
				const THREE = await import('three');
				const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
				if (disposed) return;

				const mobile = window.matchMedia(MQ.mobile).matches;
				const reduced = prefersReduced();

				const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
				renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
				renderer.outputColorSpace = THREE.SRGBColorSpace;
				renderer.toneMapping = THREE.ACESFilmicToneMapping;
				renderer.toneMappingExposure = 1.05;
				host.appendChild(renderer.domElement);

				const scene = new THREE.Scene();
				const pmrem = new THREE.PMREMGenerator(renderer);
				const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
				scene.environment = envTex;

				const camera = new THREE.PerspectiveCamera(mobile ? 42 : 34, 1, 0.1, 100);
				camera.position.set(0, 0.4, mobile ? 17 : 16);

				// Materiales
				const gold = new THREE.MeshStandardMaterial({ color: 0xd4ad5a, metalness: 1, roughness: 0.22 });
				const goldDim = new THREE.MeshStandardMaterial({ color: 0xa8843a, metalness: 1, roughness: 0.38 });
				const marble = new THREE.MeshStandardMaterial({ color: 0x1a4d3a, metalness: 0.2, roughness: 0.35 });

				const root = new THREE.Group();
				scene.add(root);

				// --- Balanza ---
				const scale = new THREE.Group();
				root.add(scale);
				const geos: { dispose(): void }[] = [];
				const add = <T extends { dispose(): void }>(g: T) => (geos.push(g), g);

				const pillar = new THREE.Mesh(add(new THREE.CylinderGeometry(0.08, 0.11, 4.2, 32)), gold);
				pillar.position.y = -0.3;
				scale.add(pillar);
				const base1 = new THREE.Mesh(add(new THREE.CylinderGeometry(0.9, 1.1, 0.16, 64)), gold);
				base1.position.y = -2.4;
				scale.add(base1);
				const base2 = new THREE.Mesh(add(new THREE.CylinderGeometry(0.55, 0.75, 0.2, 64)), goldDim);
				base2.position.y = -2.22;
				scale.add(base2);
				const top = new THREE.Mesh(add(new THREE.SphereGeometry(0.2, 32, 32)), gold);
				top.position.y = 1.95;
				scale.add(top);

				const beam = new THREE.Group();
				beam.position.y = 1.6;
				scale.add(beam);
				const bar = new THREE.Mesh(add(new THREE.CylinderGeometry(0.045, 0.045, 4.4, 24)), gold);
				bar.rotation.z = Math.PI / 2;
				beam.add(bar);

				const pans: InstanceType<typeof THREE.Group>[] = [];
				const panGeo = add(new THREE.SphereGeometry(0.75, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2));
				const chainGeo = add(new THREE.CylinderGeometry(0.012, 0.012, 1.6, 6));
				for (const side of [-1, 1]) {
					const hanger = new THREE.Group();
					hanger.position.x = side * 2.15;
					beam.add(hanger);
					for (const a of [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]) {
						const chain = new THREE.Mesh(chainGeo, goldDim);
						chain.position.set(Math.cos(a) * 0.32, -0.78, Math.sin(a) * 0.32);
						chain.rotation.z = Math.cos(a) * 0.2;
						chain.rotation.x = -Math.sin(a) * 0.2;
						hanger.add(chain);
					}
					const pan = new THREE.Mesh(panGeo, gold);
					pan.position.y = -1.55;
					pan.scale.y = 0.35;
					hanger.add(pan);
					pans.push(hanger);
				}

				// --- Columnas en anillo (la "casa") ---
				const colGeo = add(new THREE.CylinderGeometry(0.09, 0.09, 5.4, 20));
				const capGeo = add(new THREE.BoxGeometry(0.42, 0.12, 0.42));
				const ring = new THREE.Group();
				root.add(ring);
				const COLS = mobile ? 8 : 12;
				for (let i = 0; i < COLS; i++) {
					const a = (i / COLS) * Math.PI * 2;
					const g = new THREE.Group();
					g.position.set(Math.cos(a) * 4.4, -0.2, Math.sin(a) * 4.4);
					const c = new THREE.Mesh(colGeo, marble);
					g.add(c);
					const cap1 = new THREE.Mesh(capGeo, goldDim);
					cap1.position.y = 2.75;
					g.add(cap1);
					const cap2 = new THREE.Mesh(capGeo, goldDim);
					cap2.position.y = -2.75;
					g.add(cap2);
					ring.add(g);
				}
				const halo = new THREE.Mesh(add(new THREE.TorusGeometry(4.4, 0.025, 12, 160)), gold);
				halo.rotation.x = Math.PI / 2;
				halo.position.y = 2.85;
				ring.add(halo);
				const halo2 = halo.clone();
				halo2.position.y = -2.85;
				ring.add(halo2);

				// --- Polvo de oro ---
				const COUNT = mobile ? 350 : 1100;
				const pos = new Float32Array(COUNT * 3);
				for (let i = 0; i < COUNT; i++) {
					const r = 2 + Math.random() * 9;
					const t = Math.random() * Math.PI * 2;
					pos[i * 3] = Math.cos(t) * r;
					pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
					pos[i * 3 + 2] = Math.sin(t) * r - 2;
				}
				const dustGeo = add(new THREE.BufferGeometry());
				dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
				const dustMat = new THREE.PointsMaterial({
					color: 0xe8d08f,
					size: mobile ? 0.04 : 0.035,
					transparent: true,
					opacity: 0.75,
					depthWrite: false,
					blending: THREE.AdditiveBlending
				});
				const dust = new THREE.Points(dustGeo, dustMat);
				scene.add(dust);

				// Luces
				scene.add(new THREE.AmbientLight(0xffffff, 0.15));
				const key = new THREE.DirectionalLight(0xffe2a8, 2.4);
				key.position.set(4, 6, 6);
				scene.add(key);
				const rim = new THREE.PointLight(0x2f8a64, 40, 20);
				rim.position.set(-5, 1, -3);
				scene.add(rim);

				root.rotation.x = 0.12;
				root.position.x = mobile ? 0 : 1.4;
				if (mobile) root.scale.setScalar(0.85);
				scene.fog = new THREE.Fog(0x0a0a09, 12, 26);

				// Tamaño
				const resize = () => {
					const w = host.clientWidth;
					const h = host.clientHeight;
					renderer.setSize(w, h, false);
					camera.aspect = w / Math.max(h, 1);
					camera.updateProjectionMatrix();
				};
				const ro = new ResizeObserver(resize);
				ro.observe(host);
				resize();

				// Mouse
				let mx = 0;
				let my = 0;
				const onMove = (e: PointerEvent) => {
					mx = e.clientX / window.innerWidth - 0.5;
					my = e.clientY / window.innerHeight - 0.5;
				};
				window.addEventListener('pointermove', onMove, { passive: true });

				// Bucle con pausa fuera de pantalla
				const t0 = performance.now();
				let raf = 0;
				let visible = true;
				const tick = () => {
					raf = requestAnimationFrame(tick);
					const t = (performance.now() - t0) / 1000;
					const speed = reduced ? 0 : 1;
					const sway = Math.sin(t * 0.8) * 0.09 * speed;
					beam.rotation.z = sway;
					pans.forEach((p) => (p.rotation.z = -sway));
					ring.rotation.y = t * 0.07 * speed + scrollP * 1.2;
					scale.rotation.y = Math.sin(t * 0.3) * 0.35 * speed + mx * 0.6;
					scale.position.y = Math.sin(t * 1.1) * 0.08 * speed;
					dust.rotation.y = t * 0.02 * speed;
					camera.position.x += (mx * 1.4 - camera.position.x) * 0.04;
					camera.position.y += (0.4 - my * 1.0 + scrollP * 2 - camera.position.y) * 0.04;
					camera.position.z = (mobile ? 17 : 16) + scrollP * 5;
					camera.lookAt(mobile ? 0 : 0.6, scrollP * 0.8, 0);
					renderer.render(scene, camera);
				};
				const io = new IntersectionObserver(([entry]) => {
					visible = entry.isIntersecting;
					cancelAnimationFrame(raf);
					if (visible) {
						tick();
					}
				});
				io.observe(host);
				const onVis = () => {
					cancelAnimationFrame(raf);
					if (!document.hidden && visible) tick();
				};
				document.addEventListener('visibilitychange', onVis);
				loaded = true;

				cleanup = () => {
					cancelAnimationFrame(raf);
					io.disconnect();
					ro.disconnect();
					window.removeEventListener('pointermove', onMove);
					document.removeEventListener('visibilitychange', onVis);
					geos.forEach((g) => g.dispose());
					[gold, goldDim, marble, dustMat].forEach((m) => m.dispose());
					envTex.dispose();
					pmrem.dispose();
					renderer.dispose();
					renderer.forceContextLoss();
					renderer.domElement.remove();
				};
			} catch (e) {
				console.warn('Escena 3D no disponible', e);
				failed = true;
			}
		};

		// En celulares, equipos modestos o con ahorro de datos no se descarga three.js (~750 KB):
		// se muestra el fondo estático, que carga al instante.
		const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
		const lite =
			window.matchMedia('(max-width: 1023.98px), (pointer: coarse)').matches ||
			prefersReduced() ||
			nav.connection?.saveData === true ||
			/(^|-)2g|3g/.test(nav.connection?.effectiveType ?? '') ||
			(nav.deviceMemory ?? 8) < 4 ||
			(navigator.hardwareConcurrency ?? 8) < 4;
		if (lite) {
			failed = true;
			return;
		}

		// Carga diferida: cuando el navegador esté libre
		const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
		if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 2500 });
		else setTimeout(start, 1200);

		return () => {
			disposed = true;
			cleanup();
		};
	});
</script>

<div
	bind:this={host}
	class="absolute inset-0 transition-opacity duration-[1.6s] [&>canvas]:h-full [&>canvas]:w-full"
	class:opacity-0={!loaded}
	aria-hidden="true"
></div>
{#if failed}
	<div class="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,var(--color-emerald-2),transparent_60%)]" aria-hidden="true"></div>
{/if}
