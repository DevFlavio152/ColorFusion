// Puxa o número que veio da URL
let unlockedLevel = parseInt(window.NIVEL_DESBLOQUEADO) || 1;
let selectedPhase = unlockedLevel > 4 ? 4 : unlockedLevel; 
let currentPhase = 1;
let mixedInPhase = new Set();
let draggedClone = null, originalEl = null, offsetX = 0, offsetY = 0;
let phaseCompleted = false;

// Se veio do link de outra fase, pula a tela inicial e vai direto pro mapa!
window.onload = () => {
    if (unlockedLevel > 1) {
        document.getElementById('main-menu').style.display = 'none';
        document.getElementById('map-screen').style.display = 'flex';
        updateMapUI();
    }
};

    const wheelMap = { 
        'Azul': 0, 'Azul-esverdeado': 30, 'Verde': 60, 'Amarelo-esverdeado': 90, 
        'Amarelo': 120, 'Amarelo-alaranjado': 150, 'Laranja': 180, 
        'Vermelho-alaranjado': 210, 'Vermelho': 240, 'Vermelho-arroxeado': 270, 
        'Roxo': 300, 'Azul-arroxeado': 330 
    };
    
    const mixes = { 
        'vermelho+amarelo': { name: 'Laranja', hex: '#e67e22', psych: 'Energia!' },
        'amarelo+vermelho': { name: 'Laranja', hex: '#e67e22', psych: 'Energia!' },
        'azul+amarelo': { name: 'Verde', hex: '#27ae60', psych: 'Equilíbrio!' },
        'amarelo+azul': { name: 'Verde', hex: '#27ae60', psych: 'Equilíbrio!' },
        'azul+vermelho': { name: 'Roxo', hex: '#8e44ad', psych: 'Mistério!' },
        'vermelho+azul': { name: 'Roxo', hex: '#8e44ad', psych: 'Mistério!' },
        'vermelho+laranja': { name: 'Vermelho-alaranjado', hex: '#ff5722', psych: 'Vibrante!' },
        'laranja+vermelho': { name: 'Vermelho-alaranjado', hex: '#ff5722', psych: 'Vibrante!' },
        'amarelo+laranja': { name: 'Amarelo-alaranjado', hex: '#ffb300', psych: 'Otimismo!' },
        'laranja+amarelo': { name: 'Amarelo-alaranjado', hex: '#ffb300', psych: 'Otimismo!' },
        'amarelo+verde': { name: 'Amarelo-esverdeado', hex: '#9ccc65', psych: 'Frescor!' },
        'verde+amarelo': { name: 'Amarelo-esverdeado', hex: '#9ccc65', psych: 'Frescor!' },
        'azul+verde': { name: 'Azul-esverdeado', hex: '#008b8b', psych: 'Serenidade!' },
        'verde+azul': { name: 'Azul-esverdeado', hex: '#008b8b', psych: 'Serenidade!' },
        'azul+roxo': { name: 'Azul-arroxeado', hex: '#483d8b', psych: 'Profundidade!' },
        'roxo+azul': { name: 'Azul-arroxeado', hex: '#483d8b', psych: 'Profundidade!' },
        'vermelho+roxo': { name: 'Vermelho-arroxeado', hex: '#c71585', psych: 'Nobreza!' },
        'roxo+vermelho': { name: 'Vermelho-arroxeado', hex: '#c71585', psych: 'Nobreza!' }
    };

    function showMap() {
        document.getElementById('main-menu').style.display = 'none';
        document.getElementById('map-screen').style.display = 'flex';
        updateMapUI();
    }

    function selectPhase(level) {
        if (level <= unlockedLevel) { 
            selectedPhase = level; 
            updateMapUI(); 
        }
    }

    function updateMapUI() {
    const names = ["Primárias", "Secundárias", "Mono&Poli", "Quentes e Frias"]; // Adicionado a fase 4
    for (let i = 1; i <= 4; i++) { // Agora vai até 4
        const node = document.getElementById(`node-${i}`);
        if(node) {
            node.className = (i <= unlockedLevel) ? 'phase-node active' : 'phase-node locked';
            node.style.border = (i === selectedPhase) ? "3px solid #2c3e50" : "none";
        }
    }
    document.getElementById('selected-phase-name').innerText = `Fase ${selectedPhase}: ${names[selectedPhase-1]}`;
}

    function startGame() {
    if (selectedPhase === 3) {
        // Viaja direto para o ficheiro HTML das Mandalas!
        window.location.href = "mandalas.html"; 
        return; 
    }
    
    if (selectedPhase === 4) {
        // Viaja direto para o ficheiro HTML das Cores!
        window.location.href = "cores.html"; 
        return; 
    }

    // FASE 1 E 2
    document.getElementById('map-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    initPhase(selectedPhase);
}

    function initPhase(phase) {
        currentPhase = phase;
        const area = document.getElementById('color-area');
        area.innerHTML = '';
        
        if (phase === 1) {
            showIntro("Fase 1", "Misture as cores para evoluir!");
            const tri = document.createElement('div'); tri.className = "phase1-triangle";
            area.appendChild(tri);
            const colors = [{id:'azul', hex:'#2e86de', lab:'AZUL'},{id:'vermelho', hex:'#ff4757', lab:'VERMELHO'},{id:'amarelo', hex:'#ffff00', lab:'AMARELO'}];
            colors.forEach(c => { 
                createBall(c.id, c.hex, c.lab, tri); 
                addSlice(c.lab.charAt(0)+c.lab.slice(1).toLowerCase(), c.hex);
            });
        } else if (phase === 2) {
            showIntro("Fase 2", "Crie as cores secundárias!");
            const cols = document.createElement('div'); cols.className = "phase2-columns";
            area.appendChild(cols);
            const colors = [{id:'azul', hex:'#2e86de', lab:'AZUL'},{id:'vermelho', hex:'#ff4757', lab:'VERMELHO'},{id:'amarelo', hex:'#ffff00', lab:'AMARELO'},{id:'roxo', hex:'#8e44ad', lab:'ROXO'},{id:'verde', hex:'#27ae60', lab:'VERDE'},{id:'laranja', hex:'#e67e22', lab:'LARANJA'}];
            colors.forEach(c => { 
                createBall(c.id, c.hex, c.lab, cols); 
                addSlice(c.id.charAt(0).toUpperCase()+c.id.slice(1), c.hex); 
            });
        } else if (phase === 3) {
            // NOVA FASE 3: TERCIÁRIAS
            showIntro("Fase 3", "Nível Mestre: Complete o círculo cromático de 12 cores!");
            const cols = document.createElement('div'); cols.className = "phase2-columns"; // Usamos o mesmo grid da fase 2
            area.appendChild(cols);
            // Colocamos as 6 cores primárias e secundárias na tela para o jogador misturar
            const colors = [
                {id:'azul', hex:'#2e86de', lab:'AZUL'}, {id:'vermelho', hex:'#ff4757', lab:'VERM.'}, {id:'amarelo', hex:'#ffff00', lab:'AMAR.'},
                {id:'roxo', hex:'#8e44ad', lab:'ROXO'}, {id:'verde', hex:'#27ae60', lab:'VERDE'}, {id:'laranja', hex:'#e67e22', lab:'LARANJA'}
            ];
            colors.forEach(c => { 
                createBall(c.id, c.hex, c.lab, cols); 
                // Já adicionamos as 6 cores base na roda
                addSlice(c.id.charAt(0).toUpperCase()+c.id.slice(1), c.hex); 
            });
        }
    }

    function createBall(id, color, label, parent) {
        const b = document.createElement('div');
        b.id = id; b.className = 'color-ball'; b.style.background = color; b.innerText = label;
        if(id === 'amarelo') b.style.color = '#333';
        b.onpointerdown = handleDown;
        parent.appendChild(b);
    }

    function handleDown(e) {
        originalEl = e.target;
        originalEl.setPointerCapture(e.pointerId);
        const r = originalEl.getBoundingClientRect();
        draggedClone = originalEl.cloneNode(true);
        offsetX = e.clientX - r.left; offsetY = e.clientY - r.top;
        Object.assign(draggedClone.style, { position:'fixed', left:r.left+'px', top:r.top+'px', width:r.width+'px', height:r.height+'px', zIndex:6000, pointerEvents:'none', opacity:'0.8' });
        document.body.appendChild(draggedClone);
        originalEl.style.visibility = 'hidden';
        
        document.onpointermove = (ev) => {
            draggedClone.style.left = (ev.clientX - offsetX) + 'px';
            draggedClone.style.top = (ev.clientY - offsetY) + 'px';
        };
        
        document.onpointerup = (ev) => {
            const target = document.elementFromPoint(ev.clientX, ev.clientY);
            if (target && target.classList.contains('color-ball') && target !== originalEl) {
                const res = mixes[`${originalEl.id}+${target.id}`];
                if (res) showResult(res);
                else { document.getElementById('error-overlay').style.display = 'flex'; }
            }
            draggedClone.remove(); 
            originalEl.style.visibility = 'visible';
            document.onpointermove = null; document.onpointerup = null;
        };
    }

    function showResult(result) {
        document.getElementById('final-color-display').style.background = result.hex;
        document.getElementById('final-color-name').innerText = result.name;
        document.getElementById('color-psychology').innerText = result.psych;
        
        if (!mixedInPhase.has(result.name)) {
            mixedInPhase.add(result.name);
            addSlice(result.name, result.hex);
            checkWin();
        }

        document.getElementById('result-overlay').style.display = 'flex';
    }

    function checkWin() {
        let goal = 3; // Meta da fase 1
        if (currentPhase === 2) goal = 6;  // Meta da fase 2
        if (currentPhase === 3) goal = 12; // Meta da fase 3 (todas as terciárias incluídas)
        
        if (mixedInPhase.size >= goal) {
            phaseCompleted = true;
        }
    }

    function addSlice(name, hex) {
        const angle = wheelMap[name];
        if (angle === undefined) return;
        const slice = document.createElement('div');
        slice.className = 'wheel-slice';
        slice.style.background = hex;
        slice.style.transform = `rotate(${angle}deg)`;
        document.getElementById('chromatic-wheel').appendChild(slice);
    }

    function closeError() { document.getElementById('error-overlay').style.display = 'none'; }
    
    function resetAfterMix() { 
        document.getElementById('result-overlay').style.display = 'none'; 
        
        if (phaseCompleted) {
            if (currentPhase === 1) {
                finishPhase();
            } else {
                setTimeout(() => {
                    document.getElementById('victory-overlay').style.display = 'flex';
                }, 4000);
            }
        }
    }

    function showIntro(t, d) { document.getElementById('phase-title').innerText = t; document.getElementById('phase-desc').innerText = d; document.getElementById('phase-intro').style.display = 'flex'; }
    function closeIntro() { document.getElementById('phase-intro').style.display = 'none'; }
    
    function finishPhase() {
    if (phaseCompleted) {
        unlockedLevel = Math.max(unlockedLevel, currentPhase + 1);
        selectedPhase = Math.min(unlockedLevel, 4); // Limite é a fase 4
        
        // SALVA O PROGRESSO NA MEMÓRIA
        localStorage.setItem('progressoColorFusion', unlockedLevel.toString());
    }
    document.getElementById('victory-overlay').style.display = 'none';
    document.getElementById('game-screen').style.display = 'none';
    showMap();
}