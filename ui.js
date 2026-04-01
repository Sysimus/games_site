// --- SECTION 3: UI & VISUALS (The Body) ---

function updateVisuals() {
    if (!riskState.territories || Object.keys(riskState.territories).length === 0) return;

    for (const id of territoryIds) {
        const data = riskState.territories[id];
        
        // SMART SEARCH: Find any element whose ID includes our territory code
        // This handles "AK", "path-AK", "group_AK", etc.
        const el = document.querySelector(`[id*="${id}"]`);
        
        // Find the troop text: looking for something like "t-AK" or "text_AK"
        const troopEl = document.querySelector(`text[id*="${id}"], [id*="t-${id}"]`);

        if (el && data) {
            // Target the actual shape inside if the match was a group
            const shape = el.tagName === 'g' ? el.querySelector('rect, path, circle') : el;
            if (shape) {
                shape.style.fill = playerColors[data.owner];
            }
            applySelectionEffects(id);
        }

        if (troopEl && data) {
            troopEl.textContent = data.troops;
        }
    }
    updateUIStatus();
}

function updateUIStatus() {
    const player = riskState.players[riskState.currentPlayerIndex];
    const phase = riskState.currentPhase;
    const statusEl = document.getElementById('game-status');
    
    if (statusEl) {
        statusEl.innerText = `Turn: ${player} | Phase: ${phase}`;
        statusEl.style.color = playerColors[player];
        
        // Show reinforcement count if in that phase
        if (phase === "REINFORCE") {
            statusEl.innerText += ` | Troops to place: ${riskState.remainingReinforcements}`;
        }
    }
}

function applySelectionEffects(id) {
    const el = document.querySelector(`[id*="${id}"]`);
    if (!el) return;

    // 1. Clear ALL possible interaction classes
    el.classList.remove('selected-source', 'valid-target', 'dimmed', 'valid-fortify');

    const territory = riskState.territories[id];
    const currentPlayer = riskState.players[riskState.currentPlayerIndex];

    // 2. Highlighting Logic based on Phase
    if (riskState.selectedSource === id) {
        el.classList.add('selected-source');
    } 
    else if (riskState.selectedSource) {
        const neighbors = adjacencyList[riskState.selectedSource] || [];
        const isNeighbor = neighbors.includes(id);

        if (riskState.currentPhase === "ATTACK") {
            if (isNeighbor && territory.owner !== currentPlayer) {
                el.classList.add('valid-target');
            } else {
                el.classList.add('dimmed');
            }
        } 
        else if (riskState.currentPhase === "FORTIFY") {
            if (isNeighbor && territory.owner === currentPlayer) {
                el.classList.add('valid-fortify');
            } else {
                el.classList.add('dimmed');
            }
        }
    }
}

function logBattle(message) {
    const logEl = document.getElementById('battle-log');
    if (logEl) {
        const entry = document.createElement('div');
        entry.style.borderBottom = "1px solid #334155";
        entry.style.padding = "2px 0";
        entry.innerText = `> ${message}`;
        logEl.prepend(entry);
    }
    console.log(`[GAME EVENT]: ${message}`);
}