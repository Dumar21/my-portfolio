(function () {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const canvas = document.getElementById('heroCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const container = canvas.parentElement;
    const W = () => container.clientWidth  || window.innerWidth  / 2;
    const H = () => container.clientHeight || window.innerHeight;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pixelRatio = Math.min(window.devicePixelRatio, 2);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: pixelRatio < 2,
        alpha: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(W(), H());
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, W() / H(), 0.1, 200);
    camera.position.set(0, 0, 7);

    const ambientLight = new THREE.AmbientLight(0x1a1a2e, 1.2);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xf5c453, 8, 20);
    goldLight.position.set(4, 3, 4);
    scene.add(goldLight);

    const blueLight = new THREE.PointLight(0x4fc3f7, 5, 18);
    blueLight.position.set(-4, -2, 3);
    scene.add(blueLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
    rimLight.position.set(0, 5, -5);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const cubeGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2, 2, 2, 2);
    const cubeMat = new THREE.MeshStandardMaterial({
        color: 0x0d1117,
        metalness: 0.85,
        roughness: 0.15,
        envMapIntensity: 1.2,
    });
    const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
    group.add(cubeMesh);

    const wireMat = new THREE.LineBasicMaterial({
        color: 0xf5c453,
        transparent: true,
        opacity: 0.75,
    });
    const wireGeo = new THREE.EdgesGeometry(cubeGeo);
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    const innerGeo = new THREE.BoxGeometry(1.1, 1.1, 1.1);
    const innerMat = new THREE.MeshStandardMaterial({
        color: 0x4fc3f7,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 0.15,
        wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    const innerWireMat = new THREE.LineBasicMaterial({
        color: 0x4fc3f7,
        transparent: true,
        opacity: 0.4,
    });
    const innerWireGeo = new THREE.EdgesGeometry(innerGeo);
    const innerWire = new THREE.LineSegments(innerWireGeo, innerWireMat);
    group.add(innerWire);

    const ring1Geo = new THREE.TorusGeometry(2.2, 0.012, 8, 80);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0xf5c453, transparent: true, opacity: 0.55 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 4;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.6, 0.008, 8, 80);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x4fc3f7, transparent: true, opacity: 0.35 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.z = Math.PI / 6;
    group.add(ring2);

    const PARTICLE_COUNT = 180;
    const positions = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const radius = 2.8 + Math.random() * 2.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3]     = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
        color: 0xf5c453,
        size: 0.04,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    function makeTextSprite(text, color) {
        const cvs = document.createElement('canvas');
        cvs.width = 128;
        cvs.height = 128;
        const ctx = cvs.getContext('2d');
        ctx.clearRect(0, 0, 128, 128);
        ctx.font = 'bold 52px "Courier New", monospace';
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 64, 64);
        const tex = new THREE.CanvasTexture(cvs);
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.5 });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(0.8, 0.8, 1);
        return sprite;
    }

    const codeSnippets = [
        { text: '</>',  color: '#f5c453', pos: [3.4, 1.8, 0] },
        { text: '{ }',  color: '#4fc3f7', pos: [-3.2, -1.4, 1] },
        { text: '[ ]',  color: '#c084fc', pos: [1.5, 2.8, -1] },
        { text: '=>',   color: '#f5c453', pos: [-2, 2.2, 1.2] },
    ];

    const spriteObjects = codeSnippets.map(({ text, color, pos }) => {
        const sprite = makeTextSprite(text, color);
        sprite.position.set(...pos);
        scene.add(sprite);
        return sprite;
    });

    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;
    let currentRotX = 0, currentRotY = 0;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    let isInView = false;
    let isTabVisible = !document.hidden;
    let rafId = null;
    let resizePending = false;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    window.addEventListener('scroll', () => {
        const heroH = heroEl.offsetHeight;
        targetScrollProgress = Math.min(window.scrollY / heroH, 1);
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (resizePending) return;
        resizePending = true;
        requestAnimationFrame(() => {
            camera.aspect = W() / H();
            camera.updateProjectionMatrix();
            renderer.setSize(W(), H());
            resizePending = false;
        });
    });

    const clock = new THREE.Clock();

    function renderFrame() {
        const elapsed = clock.getElapsedTime();

        scrollProgress += (targetScrollProgress - scrollProgress) * 0.08;
        targetRotY = mouseX * 0.45;
        targetRotX = -mouseY * 0.3;
        currentRotX += (targetRotX - currentRotX) * 0.06;
        currentRotY += (targetRotY - currentRotY) * 0.06;

        const autoSpin = prefersReducedMotion ? 0 : elapsed;

        group.rotation.x = currentRotX + autoSpin * 0.12 + scrollProgress * Math.PI * 0.8;
        group.rotation.y = currentRotY + autoSpin * 0.18 + scrollProgress * Math.PI * 1.2;

        innerMesh.rotation.x = -autoSpin * 0.25;
        innerMesh.rotation.y =  autoSpin * 0.35;
        innerWire.rotation.x = -autoSpin * 0.25;
        innerWire.rotation.y =  autoSpin * 0.35;

        ring1.rotation.z = autoSpin * 0.2;
        ring2.rotation.x = autoSpin * 0.15;

        particles.rotation.y = autoSpin * 0.04;
        particles.rotation.x = autoSpin * 0.02;

        spriteObjects.forEach((s, i) => {
            s.position.y += prefersReducedMotion ? 0 : Math.sin(elapsed * 0.8 + i * 1.2) * 0.003;
            s.material.opacity = 0.35 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.1 + i) * 0.15);
        });

        goldLight.intensity = 7 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.8) * 2);
        wireMat.opacity = 0.55 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 2.5) * 0.2);

        camera.position.z = 7 + scrollProgress * 2.5;
        camera.position.y = -scrollProgress * 1.2;

        renderer.render(scene, camera);
    }

    function animate() {
        rafId = requestAnimationFrame(animate);
        renderFrame();
    }

    function startLoop() {
        if (rafId !== null) return;
        clock.start();
        animate();
    }

    function stopLoop() {
        if (rafId === null) return;
        cancelAnimationFrame(rafId);
        rafId = null;
        clock.stop();
    }

    function syncLoopState() {
        if (isInView && isTabVisible) {
            startLoop();
        } else {
            stopLoop();
        }
    }

    const observer = new IntersectionObserver((entries) => {
        isInView = entries[0].isIntersecting;
        syncLoopState();
    }, { threshold: 0 });
    observer.observe(heroEl);

    document.addEventListener('visibilitychange', () => {
        isTabVisible = !document.hidden;
        syncLoopState();
    });

    if (prefersReducedMotion) {
        renderFrame();
    } else {
        isInView = heroEl.getBoundingClientRect().top < window.innerHeight;
        syncLoopState();
    }
})();